import { useEffect, useRef, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';

function App() {
  const [text, setText] = useState('https://google.com');
  const qrRef = useRef(null);
  const qrInstance = useRef(null);

  useEffect(() => {
    qrInstance.current = new QRCodeStyling({
      width: 300,
      height: 300,
      data: text,
      dotsOptions: {
        color: '#000',
        type: 'rounded',
      },
      backgroundOptions: {
        color: '#fff',
      },
    });

    qrInstance.current.append(qrRef.current);
  }, []);

  useEffect(() => {
    qrInstance.current?.update({
      data: text,
    });
  }, [text]);

  return (
    <div style={{ padding: 20 }}>
      <h1>QR Generator</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          padding: '10px',
          width: '300px',
          marginTop: '20px',
        }}
      />

      <div ref={qrRef} style={{ marginTop: '20px' }} />
    </div>
  );
}

export default App;
