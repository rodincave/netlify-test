import "@/index.css";

import { mountWidget } from "skybridge/web";
import { useToolInfo } from "../helpers";

function MagicCookie() {
  const { input, output } = useToolInfo<"magic-cookie">();
  if (!output) {
    return <div>Cracking the cookie...</div>;
  }

  return (
    <div className="container">
      <div className="cookie">
        <div className="question">{input.question}</div>
        <div className="fortune">{output.message}</div>
      </div>
    </div>
  );
}

export default MagicCookie;

mountWidget(<MagicCookie />);
