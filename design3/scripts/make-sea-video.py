"""Cuts a clean section out of a screen recording and makes the looping background video.

Usage:  /usr/bin/python3 scripts/make-sea-video.py <recording> <start s> <end s> [size MB]
Writes: public/media/sea.mp4 and public/media/sea-poster.jpg

The end of the section is cross-faded into its start, so the page can simply loop the file.
Sound is dropped. Needs the system's GStreamer with Python bindings (python3-gi, the good
and ugly plugin sets) and NumPy.
"""
import os
import sys
import tempfile

import gi
import numpy as np

gi.require_version("Gst", "1.0")
from gi.repository import Gst  # noqa: E402

FPS = 30
FADE = int(1.5 * FPS)
WIDTH, HEIGHT = 1920, 1080
RAW = f"video/x-raw,format=I420,width={WIDTH},height={HEIGHT},framerate={FPS}/1"


def decode(path, start, count):
    """Yields `count` frames from `start` seconds, at a steady frame rate."""
    pipeline = Gst.parse_launch(
        f'filesrc location="{path}" ! decodebin ! videoconvert ! videoscale ! videorate ! {RAW} '
        "! appsink name=out sync=false max-buffers=8"
    )
    sink = pipeline.get_by_name("out")
    pipeline.set_state(Gst.State.PLAYING)
    sent = 0
    try:
        while sent < count:
            sample = sink.emit("try-pull-sample", 20 * Gst.SECOND)
            if sample is None:
                raise SystemExit(f"The recording ended after {sent} of {count} frames.")
            buffer = sample.get_buffer()
            if buffer.pts < start * Gst.SECOND:
                continue
            yield np.frombuffer(buffer.extract_dup(0, buffer.get_size()), np.uint8)
            sent += 1
    finally:
        pipeline.set_state(Gst.State.NULL)


def looped(path, start, count):
    """The section with its last FADE frames dissolving into its first FADE frames."""
    head = []
    for i, frame in enumerate(decode(path, start, count)):
        if i < FADE:
            head.append(frame)
        elif i < count - FADE:
            yield frame
        else:
            k = i - (count - FADE)
            mix = (k + 1) / (FADE + 1)
            yield (frame * (1 - mix) + head[k] * mix + 0.5).astype(np.uint8)


def encode(frames, tail):
    """Feeds frames into the end of a pipeline and waits for it to finish."""
    pipeline = Gst.parse_launch(
        f"appsrc name=in format=time block=true max-bytes=20000000 caps={RAW},colorimetry=bt709 ! {tail}"
    )
    source = pipeline.get_by_name("in")
    pipeline.set_state(Gst.State.PLAYING)
    for i, frame in enumerate(frames):
        buffer = Gst.Buffer.new_wrapped(frame.tobytes())
        buffer.pts = i * Gst.SECOND // FPS
        buffer.duration = Gst.SECOND // FPS
        source.emit("push-buffer", buffer)
    source.emit("end-of-stream")
    message = pipeline.get_bus().timed_pop_filtered(
        Gst.CLOCK_TIME_NONE, Gst.MessageType.EOS | Gst.MessageType.ERROR
    )
    pipeline.set_state(Gst.State.NULL)
    if message.type == Gst.MessageType.ERROR:
        raise SystemExit(str(message.parse_error()))


def main():
    if len(sys.argv) < 4:
        raise SystemExit(__doc__)
    Gst.init(None)
    source = os.path.abspath(sys.argv[1])
    start, end = float(sys.argv[2]), float(sys.argv[3])
    size = float(sys.argv[4]) if len(sys.argv) > 4 else 8.0
    count = round((end - start) * FPS)
    seconds = (count - FADE) / FPS
    bitrate = int(size * 8000 / seconds)  # kilobits per second
    media = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "media")
    video, poster = os.path.join(media, "sea.mp4"), os.path.join(media, "sea-poster.jpg")

    # Two passes spend the size budget where the waves need it.
    with tempfile.TemporaryDirectory() as work:
        for number in (1, 2):
            sink = "fakesink" if number == 1 else f'mp4mux faststart=true ! filesink location="{video}"'
            encode(
                looped(source, start, count),
                f"x264enc pass=pass{number} bitrate={bitrate} speed-preset=slow key-int-max={FPS * 2} ref=4 "
                f'multipass-cache-file="{work}/x264.log" ! video/x-h264,profile=high ! {sink}',
            )
            print(f"pass {number} done")

    first = next(iter(looped(source, start, count)))
    encode([first], f'videoconvert ! video/x-raw,format=RGB ! jpegenc quality=80 ! filesink location="{poster}"')
    print(f"{seconds:.1f}s at {bitrate} kbit/s")
    for path in (video, poster):
        print(f"{os.path.relpath(path)}: {os.path.getsize(path) / 1e6:.2f} MB")


if __name__ == "__main__":
    main()
