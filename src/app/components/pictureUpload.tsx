import * as React from "react";
import LoadingDots from "./LoadingDots";
interface PictureUploadProps {
  onSubmit: (data: string) => void;
  word: string;
  isLoading: boolean;
}

const defaultUrl = "https://res.bearbobo.com/resource/upload/W44yyxvl/upload-ih56twxirei.png";

export default function PictureUpload (props: PictureUploadProps){ 
  const [imgUrl, setImgUrl] = React.useState<string>(defaultUrl);
  const { onSubmit, word, isLoading } = props;
  // upload image
  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (! file) return;
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const data = reader.result as string;
        onSubmit(data);
        setImgUrl(data);
        resolve(data);
      }
      reader.onerror = (error) => {
        reject(error);
      }
    })
  }
  return (
    <div className="flex flex-col items-center rounded-lg border border-gray-300 p-4 bg-[#694E3E]">
        {/* 图片上传 */}
        <input type="file" accept="image/*" id="picture-upload" className="hidden" 
        onChange={handleUploadImage}
        />
        <label htmlFor="picture-upload" className="w-[200px] h-[200px] cursor-pointer">
          <img src={imgUrl} alt="picture" className="w-full h-full object-cover" />
        </label>
        {/* show word */}
        {
          isLoading ? <LoadingDots /> : (
          <div className="text-center text-lg text-white font-bold mt-2">{word || "请上传你的照片"}</div>)
        }
        
    </div>
  )
  
}