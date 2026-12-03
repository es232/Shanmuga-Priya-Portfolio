import './AmbientBackdrop.css';

const MOTES = [
  { left: '8%', top: '18%', size: 2, duration: '14s', delay: '0s' },
  { left: '16%', top: '72%', size: 3, duration: '18s', delay: '-3s' },
  { left: '24%', top: '34%', size: 2, duration: '16s', delay: '-6s' },
  { left: '33%', top: '84%', size: 2, duration: '20s', delay: '-2s' },
  { left: '42%', top: '14%', size: 3, duration: '15s', delay: '-8s' },
  { left: '51%', top: '62%', size: 2, duration: '19s', delay: '-5s' },
  { left: '59%', top: '26%', size: 2, duration: '17s', delay: '-11s' },
  { left: '68%', top: '78%', size: 3, duration: '21s', delay: '-4s' },
  { left: '76%', top: '42%', size: 2, duration: '15s', delay: '-9s' },
  { left: '84%', top: '19%', size: 3, duration: '18s', delay: '-7s' },
  { left: '91%', top: '66%', size: 2, duration: '16s', delay: '-1s' },
  { left: '12%', top: '49%', size: 2, duration: '22s', delay: '-12s' },
  { left: '47%', top: '89%', size: 2, duration: '17s', delay: '-6s' },
  { left: '64%', top: '11%', size: 2, duration: '19s', delay: '-10s' },
];

const AmbientBackdrop = () => {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="ambient-glow ambient-glow-primary" />
      <div className="ambient-glow ambient-glow-secondary" />
      <div className="ambient-grid" />
      <div className="ambient-vignette" />
      {MOTES.map((mote, index) => (
        <span
          key={index}
          className="ambient-mote"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDuration: mote.duration,
            animationDelay: mote.delay,
          }}
        />
      ))}
    </div>
  );
};

export default AmbientBackdrop;

