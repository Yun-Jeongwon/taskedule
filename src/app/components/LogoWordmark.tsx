type LogoWordmarkProps = {
  className?: string;
};

export default function LogoWordmark({ className }: LogoWordmarkProps) {
  return (
    <span className={className}>
      <span>ta</span>
      <span style={{ color: "#EA002C" }}>SK</span>
      <span>edule</span>
    </span>
  );
}
