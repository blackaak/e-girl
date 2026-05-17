export async function speakText(text) {

  const response = await fetch(
    "http://localhost:5002/speak",
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        text,
      }),
    }
  );

  const audioBlob =
    await response.blob();

  const audioUrl =
    URL.createObjectURL(audioBlob);

  const audio = new Audio(audioUrl);

  audio.play();

  return new Promise((resolve) => {
    audio.onended = resolve;
  });
}