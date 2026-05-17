import { useState } from "react";

import {
  startRecording,
  stopRecording,
} from "../../hooks/useVoiceRecorder";

import { transcribeAudio }
from "../../services/transcribe";

import { sendMessage }
from "../../services/chat";

import { speakText }
from "../../services/tts";

import { useAssistantStore }
from "../../store/useAssistantStore";

export default function Controls() {

  const [recording, setRecording] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [speaking, setSpeaking] =
    useState(false);

  const addMessage =
    useAssistantStore((s) => s.addMessage);

  async function handleMic() {

    console.log(
      "================================="
    );

    console.log(
      "[Controls] Mic button clicked"
    );

    console.log(
      "[Controls] Current state:",
      {
        recording,
        loading,
        speaking,
      }
    );

    try {

      if (!recording) {

        console.log(
          "[Voice] Starting recording..."
        );

        setRecording(true);

        console.log(
          "[Voice] Requesting microphone access..."
        );

        await startRecording();

        console.log(
          "[Voice] Recording successfully started"
        );

      } else {

        console.log(
          "[Voice] Stopping recording..."
        );

        setRecording(false);

        setLoading(true);

        const recordingStart =
          performance.now();

        const audioBlob =
          await stopRecording();

        const recordingEnd =
          performance.now();

        console.log(
          "[Voice] Recording stopped"
        );

        console.log(
          "[Voice] Audio blob:",
          audioBlob
        );

        console.log(
          "[Voice] Blob size:",
          audioBlob.size,
          "bytes"
        );

        console.log(
          "[Voice] Blob type:",
          audioBlob.type
        );

        console.log(
          "[Voice] Recording duration:",
          (
            recordingEnd -
            recordingStart
          ).toFixed(2),
          "ms"
        );

        console.log(
          "[Whisper] Sending audio to transcription server..."
        );

        const whisperStart =
          performance.now();

        const transcript =
          await transcribeAudio(
            audioBlob
          );

        const whisperEnd =
          performance.now();

        console.log(
          "[Whisper] Transcription completed"
        );

        console.log(
          "[Whisper] Transcript:",
          transcript
        );

        console.log(
          "[Whisper] Transcript length:",
          transcript?.length || 0
        );

        console.log(
          "[Whisper] Processing time:",
          (
            whisperEnd -
            whisperStart
          ).toFixed(2),
          "ms"
        );

        if (!transcript) {

          console.warn(
            "[Whisper] Empty transcript received"
          );

          setLoading(false);

          return;
        }

        console.log(
          "[Store] Adding user message..."
        );

        addMessage({
          role: "user",
          content: transcript,
        });

        console.log(
          "[Qwen] Sending transcript to LLM..."
        );

        const llmStart =
          performance.now();

        const response =
          await sendMessage(
            transcript
          );

        const llmEnd =
          performance.now();

        console.log(
          "[Qwen] Response received"
        );

        console.log(
          "[Qwen] Assistant response:",
          response
        );

        console.log(
          "[Qwen] Response length:",
          response?.length || 0
        );

        console.log(
          "[Qwen] Generation time:",
          (
            llmEnd -
            llmStart
          ).toFixed(2),
          "ms"
        );

        console.log(
          "[Store] Adding assistant message..."
        );

        addMessage({
          role: "assistant",
          content: response,
        });

        console.log(
          "[TTS] Starting Piper speech..."
        );

        setSpeaking(true);

        const ttsStart =
          performance.now();

        await speakText(response);

        const ttsEnd =
          performance.now();

        setSpeaking(false);

        console.log(
          "[TTS] Speech playback completed"
        );

        console.log(
          "[TTS] Playback time:",
          (
            ttsEnd -
            ttsStart
          ).toFixed(2),
          "ms"
        );

        console.log(
          "[Controls] Full voice pipeline completed successfully"
        );

        setLoading(false);
      }

    } catch (error) {

      console.error(
        "[Controls] Voice pipeline error:"
      );

      console.error(error);

      console.error(
        "[Controls] Stack trace:",
        error?.stack
      );

      setRecording(false);

      setLoading(false);

      setSpeaking(false);
    }

    console.log(
      "================================="
    );
  }

  return (
    <div className="controls">

      <button
        className="mic-button"
        onClick={handleMic}
        disabled={loading || speaking}
      >

        {recording
          ? "Stop"

          : loading
          ? "Thinking..."

          : speaking
          ? "Speaking..."

          : "Mic"}

      </button>

    </div>
  );
}