import { useState } from "react";
import { ArrowUpLeft, ChevronDown } from "lucide-react";
import { videoShot, type VideoBlock } from "@/data/videos";
import { CopyButton } from "./copy-button";

const EXAMPLE = "karpathy/nanoGPT";

/** Reads owner/repo out of a GitHub address, or out of "owner/repo" on its own. */
function parseRepo(value: string) {
  const path = value
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?github\.com\//i, "")
    .replace(/[?#].*$/, "");
  const match = /^([\w-]+)\/([\w.-]+?)(?:\.git)?(?:\/.*)?$/.exec(path);
  return match ? `${match[1]}/${match[2]}` : null;
}

function GithubTool() {
  const [value, setValue] = useState("");
  const typed = value.trim() !== "";
  const repo = typed ? parseRepo(value) : EXAMPLE;
  return (
    <div className="v-tool">
      <label htmlFor="repo">لينك المشروع</label>
      <input
        id="repo"
        dir="ltr"
        inputMode="url"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        placeholder={`github.com/${EXAMPLE}`}
        value={value}
        aria-invalid={repo === null}
        aria-describedby="repo-hint"
        onChange={(event) => setValue(event.target.value)}
      />
      <p id="repo-hint" aria-live="polite">
        {repo === null
          ? "اللينك لازم يكون فيه اسم الحساب واسم المشروع، زي github.com/karpathy/nanoGPT"
          : typed
            ? "اللينكين جاهزين:"
            : "ده مثال، حط لينك مشروعك مكانه:"}
      </p>
      {repo ? (
        <ul>
          {(
            [
              ["diagram", "افتح الرسمة"],
              ["ingest", "افتح النص"],
            ] as const
          ).map(([word, label]) => (
            <li key={word}>
              <span dir="ltr">
                git<b>{word}</b>.com/{repo}
              </span>
              <a
                className="v-button"
                href={`https://git${word}.com/${repo}`}
                target="_blank"
                rel="noreferrer"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Code({ children }: { children: string }) {
  return (
    <pre dir="ltr" tabIndex={0}>
      <code>{children}</code>
    </pre>
  );
}

export function Block({ block }: { block: VideoBlock }) {
  if (block.type === "prompts") {
    return block.items.map((item, index) => (
      <section className="v-block" key={item.title}>
        <div className="v-label">
          <h2>
            الطلب {index + 1}: {item.title}
          </h2>
          {index === 0 ? <p>{block.body}</p> : null}
        </div>
        <div className="v-content v-prompt">
          <p>{item.text}</p>
          <CopyButton text={item.text} label="انسخ الطلب" strong />
        </div>
      </section>
    ));
  }
  return (
    <section className="v-block" data-type={block.type}>
      <div className="v-label">
        <h2>{block.title}</h2>
        {"body" in block && block.type !== "note" ? <p>{block.body}</p> : null}
      </div>
      <div className="v-content">
        {block.type === "note" ? <p>{block.body}</p> : null}
        {block.type === "github" ? <GithubTool /> : null}
        {block.type === "links" ? (
          <ul className="v-links">
            {block.items.map((item) => (
              <li key={item.url}>
                <a href={item.url} target="_blank" rel="noreferrer">
                  <span>
                    <b>{item.name}</b>
                    <small>{item.note}</small>
                  </span>
                  <ArrowUpLeft aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        {block.type === "shots" ? (
          <ul className="v-shots" data-many={block.items.length > 2 || undefined}>
            {block.items.map((shot) => (
              <li key={shot.file}>
                <a href={shot.url ?? videoShot(shot.file)} target="_blank" rel="noreferrer">
                  <img
                    src={videoShot(shot.file)}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt}
                    loading="lazy"
                  />
                  <span>{shot.caption}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        {block.type === "steps" ? (
          <ol className="v-steps">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        ) : null}
        {block.type === "table" ? (
          <dl className="v-table">
            {block.rows.map(([name, value]) => (
              <div key={name}>
                <dt>
                  <bdi>{name}</bdi>
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {block.type === "copy" ? (
          <div className="v-prompt">
            {block.command ? <Code>{block.text}</Code> : <p>{block.text}</p>}
            <CopyButton
              text={block.text}
              label={block.command ? "انسخ الأمر" : "انسخ الرسالة"}
              strong
            />
          </div>
        ) : null}
        {block.type === "fixes" ? (
          <ol className="v-fixes">
            {block.items.map((fix, index) => (
              <li key={fix.title}>
                <details open={index === 0}>
                  <summary>
                    <i aria-hidden="true">{index + 1}</i>
                    <span>
                      <b>{fix.title}</b>
                      <small>{fix.why}</small>
                    </span>
                    <ChevronDown aria-hidden="true" />
                  </summary>
                  <div className="v-fix">
                    <img
                      src={videoShot(fix.image)}
                      width={720}
                      height={fix.imageHeight ?? 647}
                      alt=""
                      loading="lazy"
                    />
                    <p>{fix.how}</p>
                    <Code>{fix.code}</Code>
                    <div className="v-prompt">
                      <h3>الرسالة اللي تديها لـ Claude</h3>
                      <p>{fix.prompt}</p>
                      <CopyButton text={fix.prompt} label="انسخ الرسالة" strong />
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  );
}
