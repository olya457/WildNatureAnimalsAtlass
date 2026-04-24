import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Background from '../../components/Background/Background';
import { QUIZ_QUESTIONS } from '../../data/quiz';
import { COLORS } from '../../utils/theme';
import { useApp } from '../../context/AppContext';
import { useSafeSpacing } from '../../hooks/useSafeSpacing';

const getRating = (pct: number) => {
  if (pct >= 90) {
    return { label: 'Wildlife Scholar', emoji: '\uD83C\uDF93' };
  }
  if (pct >= 75) {
    return { label: 'Seasoned Explorer', emoji: '\uD83C\uDFDE\uFE0F' };
  }
  if (pct >= 55) {
    return { label: 'Curious Student', emoji: '\uD83D\uDCD6' };
  }
  if (pct >= 30) {
    return { label: 'Nature Beginner', emoji: '\uD83C\uDF31' };
  }
  return { label: 'Starting the Journey', emoji: '\uD83D\uDC23' };
};

const QuizScreen = () => {
  const { top, isSmallScreen } = useSafeSpacing();
  const { addQuizCompleted, updateBestScore, bestScore, quizzesCompleted } = useApp();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const question = useMemo(() => QUIZ_QUESTIONS[step], [step]);
  const total = QUIZ_QUESTIONS.length;

  const onAnswer = (i: number) => {
    if (reveal) {
      return;
    }
    setSelected(i);
    setReveal(true);
    if (i === question.correctIndex) {
      setCorrect(c => c + 1);
    }
  };

  const onNext = () => {
    if (step + 1 >= total) {
      const finalCorrect = correct;
      setDone(true);
      addQuizCompleted();
      const pct = Math.round((finalCorrect / total) * 100);
      updateBestScore(pct);
      return;
    }
    setStep(step + 1);
    setSelected(null);
    setReveal(false);
  };

  const restart = () => {
    setStep(0);
    setSelected(null);
    setReveal(false);
    setCorrect(0);
    setDone(false);
  };

  const share = async () => {
    try {
      await Share.share({
        message: `I scored ${correct}/${total} on the Wild Nature quiz!`,
      });
    } catch {}
  };

  if (done) {
    const pct = Math.round((correct / total) * 100);
    const rating = getRating(pct);

    return (
      <Background>
        <ScrollView
          contentContainerStyle={[styles.container, { paddingTop: top }]}
          showsVerticalScrollIndicator={false}>
          <Text style={[styles.title, isSmallScreen && styles.titleSmall]}>
            Quiz Complete
          </Text>

          <View style={styles.resultCard}>
            <Text style={styles.resultEmoji}>{rating.emoji}</Text>
            <Text style={styles.resultScore}>
              {correct} / {total}
            </Text>
            <Text style={styles.resultPct}>{pct}%</Text>
            <Text style={styles.resultLabel}>{rating.label}</Text>
            <Text style={styles.resultHint}>
              Review explanations by retaking the quiz, or explore the Glossary and Biomes to learn more.
            </Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statVal}>{quizzesCompleted}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statVal}>{bestScore}%</Text>
              <Text style={styles.statLabel}>Best</Text>
            </View>
          </View>

          <TouchableOpacity onPress={restart} activeOpacity={0.88} style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Retake quiz</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={share} activeOpacity={0.88} style={styles.secondaryBtn}>
            <Text style={styles.secondaryBtnText}>Share result</Text>
          </TouchableOpacity>
        </ScrollView>
      </Background>
    );
  }

  return (
    <Background>
      <ScrollView
        contentContainerStyle={[styles.container, { paddingTop: top }]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View style={styles.counterPill}>
            <Text style={styles.counterText}>
              Question {step + 1} of {total}
            </Text>
          </View>
          <Text style={styles.categoryPill}>{question.category}</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${((step + 1) / total) * 100}%` }]} />
        </View>

        <View style={styles.questionCard}>
          <Text style={styles.questionText}>{question.question}</Text>
        </View>

        <View style={styles.options}>
          {question.options.map((opt, i) => {
            const isCorrect = i === question.correctIndex;
            const isChosen = selected === i;
            const showCorrect = reveal && isCorrect;
            const showWrong = reveal && isChosen && !isCorrect;
            return (
              <TouchableOpacity
                key={i}
                activeOpacity={reveal ? 1 : 0.85}
                onPress={() => onAnswer(i)}
                style={[
                  styles.option,
                  showCorrect && styles.optionCorrect,
                  showWrong && styles.optionWrong,
                  reveal && !isCorrect && !isChosen && styles.optionDim,
                ]}>
                <Text
                  style={[
                    styles.optionText,
                    showCorrect && styles.optionTextCorrect,
                    showWrong && styles.optionTextWrong,
                  ]}>
                  {opt}
                </Text>
                {showCorrect ? <Text style={styles.mark}>{'\u2713'}</Text> : null}
                {showWrong ? <Text style={styles.markBad}>{'\u2715'}</Text> : null}
              </TouchableOpacity>
            );
          })}
        </View>

        {reveal ? (
          <View style={styles.expCard}>
            <Text style={styles.expLabel}>
              {'\uD83D\uDCA1 '}Explanation
            </Text>
            <Text style={styles.expText}>{question.explanation}</Text>
            <TouchableOpacity onPress={onNext} activeOpacity={0.85} style={styles.nextBtn}>
              <Text style={styles.nextText}>
                {step + 1 >= total ? 'See results' : 'Next question'}
              </Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>
    </Background>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 160,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  counterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
  },
  counterText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
  },
  categoryPill: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  progressTrack: {
    marginTop: 12,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 10,
  },
  titleSmall: {
    fontSize: 24,
  },
  questionCard: {
    marginTop: 18,
    padding: 18,
    backgroundColor: COLORS.cardBg,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  questionText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 24,
  },
  options: {
    marginTop: 16,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
    marginBottom: 10,
  },
  optionCorrect: {
    backgroundColor: 'rgba(74,222,128,0.15)',
    borderColor: COLORS.success,
  },
  optionWrong: {
    backgroundColor: 'rgba(248,113,113,0.15)',
    borderColor: COLORS.error,
  },
  optionDim: {
    opacity: 0.5,
  },
  optionText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  optionTextCorrect: {
    color: COLORS.success,
    fontWeight: '800',
  },
  optionTextWrong: {
    color: COLORS.error,
    fontWeight: '800',
  },
  mark: {
    color: COLORS.success,
    fontSize: 18,
    fontWeight: '800',
    marginLeft: 8,
  },
  markBad: {
    color: COLORS.error,
    fontSize: 18,
    fontWeight: '800',
    marginLeft: 8,
  },
  expCard: {
    marginTop: 8,
    backgroundColor: 'rgba(255,215,0,0.08)',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.25)',
  },
  expLabel: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  expText: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
  nextBtn: {
    marginTop: 14,
    backgroundColor: COLORS.primary,
    paddingVertical: 13,
    borderRadius: 22,
    alignItems: 'center',
  },
  nextText: {
    color: '#1A0B2E',
    fontSize: 14,
    fontWeight: '800',
  },
  resultCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
    marginTop: 20,
  },
  resultEmoji: {
    fontSize: 54,
    marginBottom: 10,
  },
  resultScore: {
    color: COLORS.text,
    fontSize: 38,
    fontWeight: '800',
  },
  resultPct: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  resultLabel: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 10,
  },
  resultHint: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 14,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 14,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  statVal: {
    color: COLORS.primary,
    fontSize: 22,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  primaryBtn: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 22,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#1A0B2E',
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryBtn: {
    marginTop: 10,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 22,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '800',
  },
});

export default QuizScreen;
