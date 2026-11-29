import v from "./S04Sell.module.css";

export default function S04SellAudit() {
  return (
    <div className={v.audit}>
      <div className={v.auditCopy}>
        <p>
          After the flow was built I ran a design audit on it and fixed the quick wins straight away. One example: the photo and room counters were 36 pixels square, under the 44 pixel minimum for a comfortable thumb target. They are now 44.
        </p>
      </div>
      <div className={v.auditPair} role="img" aria-label="Counter buttons before at 36 pixels and after at 44 pixels">
        <div className={v.auditCell}>
          <span className={`${v.tap} ${v.tapOld}`}>+</span>
          <span className={v.auditLbl}>Before, 36 px</span>
        </div>
        <div className={v.auditCell}>
          <span className={`${v.tap} ${v.tapNew}`}>+</span>
          <span className={v.auditLbl}>After, 44 px</span>
        </div>
      </div>
    </div>
  );
}
