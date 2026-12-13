import React, { useEffect, useRef } from 'react';
import './App.css';
import Grainient from './components/grainient';
import HeaderBox from './components/header-box';
import Explanation from './components/explanation';

async function recordVisit() {
  const configuredBinUrl = import.meta.env.VITE_JSONBIN_URL?.trim();
  const masterKey = import.meta.env.VITE_JSONBIN_MASTER_KEY;

  if (!configuredBinUrl || !masterKey) {
    throw new Error('VITE_JSONBIN_URL and VITE_JSONBIN_MASTER_KEY must be configured.');
  }

  const binUrl = configuredBinUrl.replace(/\/+$/, '').replace(/\/latest$/, '');
  const headers = {
    'Content-Type': 'application/json',
    'X-Master-Key': masterKey,
  };

  const [ipResponse, binResponse] = await Promise.all([
    fetch('https://api.ipify.org?format=json'),
    fetch(`${binUrl}/latest`, { headers }),
  ]);

  if (!ipResponse.ok) {
    throw new Error(`IP lookup failed: ${ipResponse.status} ${ipResponse.statusText}`);
  }
  if (!binResponse.ok) {
    throw new Error(`JSONBin read failed: ${binResponse.status} ${binResponse.statusText}`);
  }

  const { ip } = await ipResponse.json();
  const binPayload = await binResponse.json();
  const record = binPayload.record ?? binPayload;

  if (typeof ip !== 'string' || !ip) {
    throw new Error('IP lookup returned no IP address.');
  }
  if (!Number.isSafeInteger(record.visitCount) || !Array.isArray(record.history)) {
    throw new Error('JSONBin record must contain an integer visitCount and an array history.');
  }

  const now = new Date();
  const pad = value => String(value).padStart(2, '0');
  const visitTime = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const updatedRecord = {
    ...record,
    visitCount: record.visitCount + 1,
    history: [...record.history, { ip_address: ip, visitTime }],
  };
  const updateResponse = await fetch(binUrl, {
    method: 'PUT',
    headers,
    body: JSON.stringify(updatedRecord),
  });

  if (!updateResponse.ok) {
    throw new Error(`JSONBin update failed: ${updateResponse.status} ${updateResponse.statusText}`);
  }
}

export default function App() {
  const visitRecorded = useRef(false);

  useEffect(() => {
    if (visitRecorded.current) return;
    visitRecorded.current = true;

    recordVisit().catch(error => {
      console.error('Failed to record visit:', error);
    });
  }, []);

  const reflections = [
    {
      "title" : "Facts",
      "paragraph" : "Salah satu momen yang paling berkesan bagi saya adalah pertemuan pertama di Mata Kuliah Umum Religiusitas. Mata kuliah paling pertama yang saya hadiri tepat setelah memasuki dunia kuliah. Di pertemuan pertama, cukup banyak memori yang saya ingat. Mulai dari berkenalan dan berdinamika, membentuk kelompok dengan teman lintas fakultas, hingga diskusi pertama dengan kelompok. Dari kegiatan-kegiatan tersebut, saya dapat melihat dengan jelas mereka memiliki ambisi yang besar, berdaya juang, dan dipenuhi antusias yang membara.<br/><br/>Saya merasa termotivasi dan terinspirasi oleh mereka, yang memunculkan rasa untuk ingin memberikan energi positif yang sama dengan ambisi, daya juang, dan antusiasme yang seimbang."
    },
    {
      "title": "Feelings",
      "paragraph": "Sebelumnya, saya sempat merasa kurang nyaman ketika mengerjakan tugas secara berkelompok, karena pengalaman saya tentang mengerjakan tugas secara berkelompok yang kurang memuaskan, dari koordinasi, kontribusi anggota, dan kualitas pekerjaan. Tapi, setelah melihat karakter kelompok saya, saya merasa jauh lebih tenang dan merasa semuanya akan berjalan dengan sangat baik. Pun kalau ada masalah, tidak akan memberatkan. Hal ini kembali memunculkan rasa semangat yang semakin membara di dalam diri saya, rasa ingin mengimbangi energi positif yang saya dapat dari mereka."
    },
    {
      "title": "Findings",
      "paragraph": "Dari pengalaman tersebut, saya mendapatkan cukup banyak sudut pandang baru mengenai berkolaborasi, berkontribusi, dan berinteraksi.<br/><br/>Pertama, lingkungan dapat memengaruhi seseorang. Berada di lingkungan yang berdampak dan berenergi positif dapat menumbuhkan inisiatif untuk juga menyebarkan dampak dan energi positif. Pun sebaliknya, berada di lingkungan yang kurang baik, juga dapat berpengaruh ke karakter seseorang sesuai dengan lingkungannya.<br/><br/>Kedua, timbal balik. Saya belajar bagaimana merespon energi positif yang diberikan orang lain dengan juga memberikan energi positif bagi orang disekitar saya.<br/><br/>Ketiga, adaptif dan kritis. Kelompok yang berisi mahasiswa dari lintas fakultas menjadi tantangan ketika menentukan waktu dan tempat untuk berdiskusi mengenai tugas-tugas. Hal ini mendorong saya untuk berpikir kritis dan beradaptasi dalam menentukan waktu diskusi, pembagian tugas, dan bahkan hingga cara pengerjaan tugas."
    },
    {
      "title": "Futures",
      "paragraph": "Dengan pelajaran dan sudut pandang baru yang sudah saya dapatkan, saya ingin menjadi orang yang lebih kritis, visioner, dan peduli.<br/><br/>Saya sudah memiliki komitmen untuk diri saya sendiri yaitu “Helping more and more people”, dan dari pelajaran yang saya dapat, saya menyadari bahwa ini tidak berhenti hanya di saya saja, tapi juga bisa menyebar ke orang lain. Saya ingin mengokohkan dan berpegang kuat dengan komitmen ini demi menciptakan lingkungan yang berdampak positif. Komitmen ini juga yang mendorong saya untuk kritis tentang bagaimana membantu sesama tanpa merugikan diri sendiri maupun orang lain dan menciptakan solusi yang benar-benar berdampak.<br/><br/>Salah satu yang sudah saya lakukan adalah bertukar ilmu dengan teman di mata kuliah wajib. Saya sering berbagi ilmu dan pemahaman dengan teman-teman saya, kadang mereka yang meminta untuk diajari, kadang juga saya yang berinisiatif. Ada 1 kalimat yang membuat saya merasa dihargai, “Aku ngerasa berkembang temenan sama kamu”. Dan sekarang, orang tersebut juga yang sering berbagi ilmu dengan saya dan teman-teman yang lain. Saya merasa tidak sia-sia, dan saya semakin terpanggil untuk terus melanjutkan “Helping more and more people."
    },
  ]
  return (
    <>
      {/* Background */}
      <div className='w-svw h-svh absolute overflow-hidden top-0 left-0 -z-1'>
        <Grainient
          colors={["#06101f","#0c4a6e","#0284c7","#7dd3fc","#F5F5F5"]}
          angle={12}
          flow={0.4}
          silk={0.35}
          grainAmount={0.06}
          type="linear"
          bands={1}
          softness={0.8}
          scale={1}
          speed={1}
          grainSize={0.5}
          grainAnimated
          contrast={1}
          saturation={1.58}
          variation={4}
          interactive={false}
          stir={1}
          clickSwirl
          intro
          lightMode
        />
      </div>

      <main className='flex flex-col gap-0 p-0 overflow-x-clip'>
        <section className='
          w-svw h-svh p-6 transition-default flex items-center justify-center
          md:px-10
          xl:px-40
          2xl:px-110
        '>
          <header className='flex flex-col gap-8 w-full'>
            <h1 className='text-[52px] md:text-[80px] xl:text-[100px] 2xl:text-[128px] leading-14 md:leading-21 xl:leading-28 2xl:leading-32 transition-default'>Lucas'<br/>Reflections</h1>
            <div className='flex flex-row flex-wrap md:flex-nowrap gap-3 md:gap-4 transition-default'>
              <HeaderBox title="Nama" subtitle="Lucas Harel Wirjo" />
              <HeaderBox title="NIM" subtitle="26.K1.0001" />
              <HeaderBox title="Topik" subtitle="Refleksi KKV-PT MKU" />
            </div>
          </header>
        </section>

        <section className='
          w-svw h-max pt-20 transition-default flex flex-col gap-15 justify-center
          px-0
        '>
          {reflections.map((ref) => (
            <Explanation
              title={ref.title}
              paragraph={ref.paragraph}
            />
          ))}
        </section>

        <footer className='flex flex-row justify-between items-start p-6 pt-40
          md:px-10
          xl:px-40
          2xl:px-110'
        >
          <div className='flex flex-col gap-1'>
            <span className='text-lg font-bold text-text-secondary'>Lucas Harel Wirjo</span>
            <a href="https://zenxync.github.io/lucasharel/" className='text-lg font-bold text-accent/60 hover:text-accent transition-default'>Lucas' Portfolio</a>
          </div>
          <span className='text-lg font-bold text-text-secondary'>26.K1.0001</span>
        </footer>
      </main>
    </>
  );
}