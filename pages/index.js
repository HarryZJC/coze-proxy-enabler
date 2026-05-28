import Head from 'next/head';
import ChatWidget from '../src/components/ChatWidget';

export default function Home() {
  return (
    <div>
      <Head>
        <title>AI 智能助手</title>
      </Head>
      <main>
        <ChatWidget />
      </main>
    </div>
  );
}
