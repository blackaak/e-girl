export async function transcribeAudio(
  audioBlob
) {
  const formData = new FormData();

  formData.append(
    "audio",
    audioBlob,
    "voice.wav"
  );

  const response = await fetch(
    "http://localhost:5001/transcribe",
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(
      "Transcription failed"
    );
  }

  const data = await response.json();

  return data.text;
}