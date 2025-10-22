"use client";

import Image from "next/image";
import logo from "./../../../assets/logo.png";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { error } from "console";

export default function Page() {
  const router = useRouter();
  const id = useParams().id;

  //สร้างตัวแปร state เพื่อผูกกับข้อมูลที่เกิดขึ้นที่หน้าจอ และบันทึกลงฐานข้อมูล
  const [title, setTitle] = useState<string>("");
  const [detail, setDetail] = useState<string>("");
  const [is_completed, setIsCompleted] = useState<boolean>(false);
  const [image_file, setImageFile] = useState<File | null>(null);
  const [preview_file, setPreviewFile] = useState<string | null>(null);
  const [old_image_file, setOldImageFile] = useState<string | null>(null);

  //ดึงข้อมูลจาก firebase มาแสดงที่หน้าจอตาม id ที่ได้มาจาก url
  useEffect(() => {
    //ดึงข้อมูลจาก firebase
    async function fetchData() {   }

    fetchData();
  }, []);

  //ฟังก์ชันเลือกรูปเพื่อพรีวิวก่อนที่จะอัปโหลด
  function handleSelectImagePreview(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null;

    setImageFile(file);

    if (file) {
      setPreviewFile(URL.createObjectURL(file as Blob));
    }
  }

  //ฟังก์ชันอัปโหลดรูปภาพ และบันทึกแก้ไขข้อมูลลงฐานข้อมูลที่ Firebase
  async function handleUploadAndUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    //---- อัปโหลดรูป ----
    

    //---- แก้ไขข้อมูลในคอลเล็กชันบน Firebase ----
    

  }

  return (
    <div className="flex flex-col w-6/12 mx-auto">
      {/* ส่วนหัว */}
      <div className="flex flex-col items-center mt-20">
        <Image src={logo} alt="logo" width={100} height={100} />
        <h1 className="text-xl font-bold mt-5">Manage Task App (Firebase)</h1>
        <h1 className="text-xl font-bold">บันทึกงานที่ต้องทำ</h1>
      </div>

      {/* ส่วนของการเพิ่มงานใหม่ */}
      <div className="mt-10 flex flex-col border border-gray-300 p-5 rounded-xl">
        <h1 className="text-center text-xl font-bold">🔄️ แก้ไขงานเก่า</h1>

        <form onSubmit={handleUploadAndUpdate}>
          <div className="flex flex-col mt-5">
            <label className="text-lg font-bold">งานที่ทำ</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-gray-300 rounded-lg p-2"
            />
          </div>

          <div className="flex flex-col mt-5">
            <label className="text-lg font-bold">รายละเอียดงาน</label>
            <textarea
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              className="border border-gray-300 rounded-lg p-2"
            ></textarea>
          </div>

          <div className="flex flex-col mt-5">
            <label className="text-lg font-bold">อัปโหลดรูปภาพ</label>
            <input
              id="fileInput"
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleSelectImagePreview}
            />
            <label
              htmlFor="fileInput"
              className="bg-blue-500 rounded-lg p-2 text-white
                                                      cursor-pointer w-30 text-center"
            >
              เลือกรูป
            </label>

            {preview_file && (
              <div className="mt-3">
                <Image
                  src={preview_file}
                  alt="preview"
                  width={100}
                  height={100}
                />
              </div>
            )}
          </div>

          <div className="flex flex-col mt-5">
            <label className="text-lg font-bold">สถานะงาน</label>
            <select
              className="border border-gray-300 rounded-lg p-2"
              value={is_completed ? "1" : "0"}
              onChange={(e) => setIsCompleted(e.target.value === "1")}
            >
              <option value="0">ยังไม่เสร็จสิ้น</option>
              <option value="1">เสร็จสิ้น</option>
            </select>
          </div>

          <div className="flex flex-col mt-5">
            <button
              type="submit"
              className="bg-green-500 rounded-lg p-2 text-white"
            >
              บันทึกแก้ไขงาน
            </button>
          </div>
        </form>
      </div>

      {/* ส่วนของลิงค์กลับไปหน้าแสดงงานทั้งหมด */}
      <div className="flex justify-center mt-10">
        <Link href="/alltask" className="text-blue-600 font-bold">
          กลับไปแสดงงานทั้งหมด
        </Link>
      </div>
    </div>
  );
}
