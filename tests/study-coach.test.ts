import { strict as assert } from "node:assert";
import { test } from "node:test";
import { applyBatch, coachContext, type KnowledgeGap, readGaps, overloads, propose } from "../src/lib/study-coach";
import { applyStudyChanges, createStudyChanges } from "../src/lib/study-changes";
import { addDays, type Plan, type Task } from "../src/lib/study-plan";

const today = "2026-12-20";
const task = (id: string, offset: number, minutes = 30): Task => ({
  id, title: id, date: addDays(today,offset), slot:"home", minutes, done:false,
});
const make = (...tasks: Task[]): Plan => ({tasks,logs:{}});
const gap: KnowledgeGap = {
  topic:"JOIN FETCH", status:"unconfirmed", evidence:today, reason:"Chưa thấy cách xử lý N+1.",
  description:"Tìm hiểu truy vấn tải quan hệ trong một lần.", minutes:30, date:today, slot:"home",
  deferId:"CV", deferDate:addDays(today,1), deferReason:"Flexible",
};

test("reject review activities, duplicates, invented evidence and unsupported blockers", () => {
  const p = make(task("JPA",0));
  p.reviews = {[today]:{level:0,rating:0,due:today}};
  const context = coachContext(p,today);
  assert(!("reviews" in context));
  const topics = ["Ôn lại JPA","Review Java","Củng cố Java","Ôn tập","JPA"];
  const gaps: KnowledgeGap[] = [...topics.map(topic => ({...gap,topic})),
    {...gap,topic:"SQL",description:"Hãy ôn lại truy vấn SQL"},
    {...gap,topic:"A",evidence:addDays(today,-1)}, {...gap,topic:"B",status:"blocked"},
    gap,{...gap,topic:"join fetch"}];
  assert.deepEqual(readGaps({gaps},context),[gap]);
  assert.deepEqual(propose(p,today,gaps.slice(0,5)).size,0);
});

test("all gaps including unconfirmed ones need a valid schedule", () => {
  const p = make(task("JPA",0),task("Spring Security",60));
  const context = coachContext(p,today);
  assert.equal(context.tasks.length,2);
  for (const invalid of [{date:""}, {date:addDays(today,14)}, {slot:""}, {slot:"unknown"}, {minutes:0}, {minutes:61}]) {
    assert.throws(() => readGaps({gaps:[{...gap,...invalid}]},context), /Incomplete Gemini schedule/);
  }
  const gaps = readGaps({gaps:[gap]},context);
  assert.equal(propose(p,today,gaps).get(gap.topic)?.after.title,gap.topic);
});

test("supplement stays on the topic day and optionally defers an unfinished task", () => {
  const p = make(task("JPA",0,90),task("CV",0,30),task("Java",1,120));
  const c = propose(p,today,[gap]).get(gap.topic)!;
  assert.equal(c.after.date,today);
  assert.equal(c.defer?.after.date,gap.deferDate);
  const add = {...c,after:{...c.after,id:"new"}};
  assert.equal(applyBatch(p,[add])?.tasks[1].date,today);
  assert.match(overloads(p,[add])[0],/20\/12.*30/);
  const batch = [add,c.defer!];
  assert.match(overloads(p,batch)[0],/21\/12.*30/);
  const next = applyBatch(p,batch)!;
  const stored = applyStudyChanges(p,JSON.parse(JSON.stringify(createStudyChanges(p,next))))!;
  assert.equal(stored.tasks[1].date,gap.deferDate);
  assert.deepEqual(applyBatch(stored,batch,true)?.tasks,p.tasks);
  assert.equal(propose(stored,today,[gap]).size,0);
  stored.tasks[1].done = true;
  assert.equal(applyBatch(stored,batch,true),null);
  for (const patch of [{deferDate:today},{deferDate:addDays(today,14)},{deferId:"Java"}]) {
    assert.equal(propose(p,today,[{...gap,...patch}]).get(gap.topic)?.defer,undefined);
  }
  p.tasks[1].done = true;
  assert.equal(propose(p,today,[gap]).get(gap.topic)?.defer,undefined);
});

test("full journal preserves long entries, code and legacy fields without images", () => {
  const p = make();
  const log = {learned:"SQL",body:"SQL ![a](data:image/jpeg;base64,secret)",blocker:"",next:"",energy:"steady" as const,images:{a:"secret"}};
  for (let i=0;i<40;i++) p.logs[addDays(today,-i)] = log;
  const code = "x".repeat(2500) + "\n```java\nSystem.out.println(42);\n```";
  p.dailyLog = {date:addDays(today,-40),entry:{...log, body:code, blocker:"<img src='secret'>issue",
    next:"![x](#check-in-image-00000000-0000-4000-9000-000000000000?width=320)next"}};
  const context = coachContext(p,today);
  assert.equal(context.logs.length,41);
  assert.equal(context.logs[40].body,code);
  assert.equal(context.logs[40].blocker,"issue");
  assert.equal(context.logs[40].next,"next");
  assert.equal(context.logs[40].learned,"SQL");
  assert(!JSON.stringify(context).includes("secret"));
});
