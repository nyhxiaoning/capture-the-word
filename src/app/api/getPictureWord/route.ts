import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const userPrompt = `分析图片内容，找出最能描述图片的一个英文单词，尽量选择雅思词汇。
返回JSON数据：
{
  "image_discription": "图片描述",
  "representative_word": "图片代表的英文单词",
  "example_sentence": "结合英文单词和图片描述，给出一个简单的例句",
  "example_sentence_chinese": "结合example_sentence，给出中文翻译"
}`

console.log(process.env.MOONSHOT_API_KEY,'接入不同的api库')
const client = new OpenAI({
  apiKey: process.env.MOONSHOT_API_KEY,
  baseURL: "https://api.moonshot.cn/v1"
})

export async function POST(req: NextRequest) {
  const imageData = await req.json();
  try {
    const completition = await client.chat.completions.create({
      model: "moonshot-v1-8k-vision-preview",
      messages: [
        {
          role: "user",
          content: [{
            type: "image_url",
            image_url: {
              url: imageData,
              }
            },
            {
              type: "text",
              text: userPrompt
            }
          ]
        }
      ],
      stream: false,
    });
    const result = completition.choices[0].message.content;
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to get picture word" }, { status: 500 });
  }
}