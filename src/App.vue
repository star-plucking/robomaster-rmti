<script setup>
import { computed, reactive, ref } from "vue";
import {
  questions,
  rankTendencyTags,
  rankTypes,
  scoreProfile,
  traitLabels,
} from "./data/rmti";

const answers = reactive(Array(questions.length).fill(null));
const currentIndex = ref(0);
const started = ref(false);
const finished = computed(() => answers.every((answer) => typeof answer === "number"));

const profile = computed(() => scoreProfile(answers));
const rankedResults = computed(() => rankTypes(profile.value));
const result = computed(() => rankedResults.value[0]);
const alternatives = computed(() => rankedResults.value.slice(1, 4));
const tendencyResults = computed(() => rankTendencyTags(profile.value));
const tendencyTag = computed(() => tendencyResults.value[0]);
const progress = computed(() => {
  const done = answers.filter((answer) => typeof answer === "number").length;
  return Math.round((done / questions.length) * 100);
});

const scale = [
  { value: 1, label: "非常不像" },
  { value: 2, label: "不太像" },
  { value: 3, label: "看情况" },
  { value: 4, label: "比较像" },
  { value: 5, label: "非常像" },
];

function selectAnswer(value) {
  answers[currentIndex.value] = value;
  if (currentIndex.value < questions.length - 1) {
    currentIndex.value += 1;
  }
}

function nextQuestion() {
  if (currentIndex.value < questions.length - 1) {
    currentIndex.value += 1;
  }
}

function previousQuestion() {
  if (currentIndex.value > 0) {
    currentIndex.value -= 1;
  }
}

function jumpToFirstUnanswered() {
  const target = answers.findIndex((answer) => typeof answer !== "number");
  currentIndex.value = target === -1 ? questions.length - 1 : target;
}

function restart() {
  answers.fill(null);
  currentIndex.value = 0;
  started.value = false;
}

const currentQuestion = computed(() => questions[currentIndex.value]);
</script>

<template>
  <main class="page-shell">
    <section class="hero-panel">
      <div class="hero-copy">
        <p class="eyebrow">RoboMaster Type Indicator</p>
        <h1>测测你的 RMTI 类型</h1>
        <p class="lead">
          这不是官方人格量表，而是一套从 RoboMaster 兵种、构型、整活路线、赛场分工和隐藏生态位里长出来的民间类型系统。
          你最后拿到的，不是“你像哪种普通 MBTI”，而是“你在 RM 世界里更像哪台车，或者哪种赛场幽灵”。
        </p>
      </div>
      <div class="hero-note">
        <p>测试机制</p>
        <ul>
          <li>32 道题，5 级量表作答</li>
          <li>按 10 个 RM 气质维度建模</li>
          <li>结果会给出主类型和 3 个相近类型</li>
        </ul>
      </div>
    </section>

    <section v-if="!started" class="intro-card">
      <div>
        <p class="card-kicker">开始前</p>
        <h2>按“你最自然的状态”作答</h2>
        <p>
          别按你想成为的人来选，也别按你觉得队友希望你是什么来选。想一想你在做车、看比赛、带队、吵规则、写文档或者半夜整活时最本能的倾向。
        </p>
      </div>
      <button class="primary-button" @click="started = true">进入测试</button>
    </section>

    <section v-else-if="!finished" class="test-layout">
      <aside class="question-nav">
        <div class="progress-box">
          <p class="card-kicker">进度</p>
          <strong>{{ progress }}%</strong>
          <div class="progress-track">
            <div class="progress-bar" :style="{ width: `${progress}%` }"></div>
          </div>
          <p>{{ currentIndex + 1 }} / {{ questions.length }}</p>
        </div>

        <div class="number-grid">
          <button
            v-for="(question, index) in questions"
            :key="question.id"
            class="index-pill"
            :class="{
              active: index === currentIndex,
              answered: typeof answers[index] === 'number',
            }"
            @click="currentIndex = index"
          >
            {{ index + 1 }}
          </button>
        </div>
      </aside>

      <section class="question-card">
        <p class="card-kicker">第 {{ currentQuestion.id }} 题</p>
        <h2>{{ currentQuestion.prompt }}</h2>

        <div class="scale-grid">
          <button
            v-for="item in scale"
            :key="item.value"
            class="scale-button"
            :class="{ selected: answers[currentIndex] === item.value }"
            @click="selectAnswer(item.value)"
          >
            <span>{{ item.value }}</span>
            <small>{{ item.label }}</small>
          </button>
        </div>

        <div class="card-actions">
          <button class="ghost-button" @click="previousQuestion" :disabled="currentIndex === 0">
            上一题
          </button>
          <button
            class="primary-button"
            @click="nextQuestion"
            :disabled="currentIndex === questions.length - 1"
          >
            下一题
          </button>
        </div>

        <button class="text-button" @click="jumpToFirstUnanswered">跳到第一道未完成题</button>
      </section>
    </section>

    <section v-else class="result-layout">
      <article class="result-card">
        <p class="card-kicker">你的主类型</p>
        <div class="result-code">{{ result.code }}</div>
        <h2>{{ result.name }}</h2>
        <p class="result-subtitle">{{ result.subtitle }}</p>
        <p class="result-description">{{ result.description }}</p>

        <div class="chip-row">
          <span class="chip">{{ result.familyLabel }}</span>
          <span class="chip">匹配度 {{ result.score }}%</span>
        </div>

        <div class="result-columns">
          <div>
            <h3>你的强项</h3>
            <ul>
              <li v-for="item in result.strengths" :key="item">{{ item }}</li>
            </ul>
          </div>
          <div>
            <h3>你的风险点</h3>
            <ul>
              <li v-for="item in result.risks" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>

        <blockquote>{{ result.motto }}</blockquote>
      </article>

      <aside class="side-panel">
        <section class="alt-card">
          <p class="card-kicker">副标签</p>
          <div class="tag-code">{{ tendencyTag.code }}</div>
          <h3>{{ tendencyTag.name }}</h3>
          <p class="tag-summary">{{ tendencyTag.summary }}</p>
          <p class="tag-description">{{ tendencyTag.description }}</p>
          <div class="chip-row">
            <span class="chip">倾向值 {{ tendencyTag.score }}%</span>
          </div>
        </section>

        <section class="traits-card">
          <p class="card-kicker">你的 RM 气质画像</p>
          <div v-for="(label, key) in traitLabels" :key="key" class="trait-row">
            <span>{{ label }}</span>
            <div class="trait-track">
              <div class="trait-fill" :style="{ width: `${profile[key]}%` }"></div>
            </div>
            <strong>{{ profile[key] }}</strong>
          </div>
        </section>

        <section class="alt-card">
          <p class="card-kicker">相近类型</p>
          <div v-for="item in alternatives" :key="item.code" class="alt-item">
            <div>
              <strong>{{ item.code }}</strong>
              <p>{{ item.name }}</p>
            </div>
            <span>{{ item.score }}%</span>
          </div>
        </section>

        <button class="primary-button wide" @click="restart">重新测试</button>
      </aside>
    </section>
  </main>
</template>
