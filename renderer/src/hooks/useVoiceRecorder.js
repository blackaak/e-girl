import RecordRTC from "recordrtc";

let recorder = null;
let stream = null;

export async function startRecording() {
  stream = await navigator.mediaDevices.getUserMedia({
    audio: true,
  });

  recorder = new RecordRTC(stream, {
    type: "audio",

    mimeType: "audio/wav",

    recorderType:
      RecordRTC.StereoAudioRecorder,

    desiredSampRate: 16000,
  });

  recorder.startRecording();
}

export async function stopRecording() {
  return new Promise((resolve) => {
    recorder.stopRecording(() => {
      const blob = recorder.getBlob();

      stream.getTracks().forEach((track) =>
        track.stop()
      );

      resolve(blob);
    });
  });
}