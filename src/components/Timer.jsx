export default function Time({ min, sec }) {
  return (
    <div>
      {min}:{sec < 10 ? `0${sec}` : sec}
    </div>
  );
}
