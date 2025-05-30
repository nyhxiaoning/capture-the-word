"use client";
import { useState } from "react";
import PictureUpload from "./components/pictureUpload";

export default function Home() {
  const [word, setWord] = useState<string>("");
  const [exampleSentence, setExampleSentence] = useState<string>("");
  const [translation, setTranslation] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const handleSubmit = async (data: string) => {
    setLoading(true);
    const res = await fetch("/api/getPictureWord", {
      method: "POST",
      body: JSON.stringify(data)
    })
    const result = await res.json();
    setLoading(false);
    try {
      const finalData = JSON.parse(result);
      setWord(finalData.representative_word);
      setExampleSentence(finalData.example_sentence);
      setTranslation(finalData.example_sentence_chinese);
    } catch (e) {
      console.error(e);
    }
  }
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8">请上传你的照片</h1>
        <PictureUpload word={word} onSubmit={handleSubmit} isLoading={loading} />
        {/* sentence分析 */}
        {
          exampleSentence && (
            <div className="mt-4 text-2xl text-gray-500">
              Example: {exampleSentence}
            </div>
          )
        }
        {
          translation && (
            <div className="mt-4 text-2xl text-gray-500">
              {translation}
            </div>
          )
        }
      </div>
    </main>
  );
}
