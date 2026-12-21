import Link from "next/link";

export default function NotFound() {
  return (
    <main className="missing">
      <h1 className="section-title">없는 페이지입니다</h1>
      <p>주소가 바뀌었거나 잘못 입력됐습니다.</p>
      <Link href="/">첫 화면으로 가기</Link>
    </main>
  );
}
