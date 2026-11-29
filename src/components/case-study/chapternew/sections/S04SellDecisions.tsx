import cn from "../chapternew.module.css";
import v from "./S04Sell.module.css";
import { DECISIONS } from "./S04SellData";

export default function S04SellDecisions() {
  return (
    <ul className={v.decs} aria-label="Three decisions in the posting flow">
      {DECISIONS.map((d) => (
        <li key={d.id} className={`${cn.card} ${cn.lift} ${v.dec}`}>
          <h4 className={v.decT}>{d.title}</h4>
          <dl className={v.decL}>
            <div><dt>Decision</dt><dd>{d.decision}</dd></div>
            <div><dt>Rejected</dt><dd>{d.rejected}</dd></div>
            <div><dt>Cost</dt><dd>{d.cost}</dd></div>
          </dl>
        </li>
      ))}
    </ul>
  );
}
