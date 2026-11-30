import { Stack } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { BoardseshLogo } from '../src/components/BoardseshLogo';
import { SectionHeader } from '../src/components/SectionHeader';
import { Text } from '../src/components/Text';
import { useBottomChromeMetrics } from '../src/hooks/use-bottom-chrome-metrics';
import { useStackScreenOptions } from '../src/hooks/use-stack-screen-options';
import { useTheme } from '../src/providers/theme-provider';
import { cardCorners, spacing } from '../src/theme/tokens';

const CONTACT_LINES = [
  '如果对点岩 App 有相关改进建议或者需求合作，请联系 boom',
  '微信手机同号：13051388080',
  '小红书：conquer_boom',
  '邮箱：765227120@qq.com',
  '期待您的联系',
];

const CREDIT_LINES = [
  '本 App 线路库数据均为开源数据爬取，如有侵权，请联系开发人员下架。',
  '黑练内的教学指导感谢 @游魂老师 的连载教学文章；',
  '户外攀登顶绳相关内容感谢小红书 @轹alive；',
  '其余享攀课程简略笔记，感谢周鹏、大坑、小昭老师等等优秀的享攀教练团队成员；',
  '救援部分感谢靳毅 @法与岩 对救援体系详尽的梳理；',
  '感谢 @雨湖老师 的攀岩班车；',
  '感谢子健、晓天、冠南等我的搭档及伙伴们。',
];

export default function AboutScreen() {
  const { systemColors } = useTheme();
  const screenOptions = useStackScreenOptions();
  const bottomChrome = useBottomChromeMetrics();

  return (
    <>
      <Stack.Screen options={{ ...screenOptions, title: '关于点岩', headerShown: true }} />
      <ScrollView
        style={{ backgroundColor: systemColors.groupedBackground }}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.container,
          { paddingBottom: bottomChrome.scrollBottomPadding + spacing[6] },
        ]}
      >
        <View style={[styles.hero, { backgroundColor: systemColors.secondaryBackground }]}>
          <BoardseshLogo size={88} style={styles.heroLogo} />
          <Text variant="title1" style={styles.heroTitle}>
            点岩
          </Text>
          <Text variant="body" color={systemColors.secondaryLabel} style={styles.heroBody}>
            攀岩板灯光控制 App
          </Text>
        </View>

        <View style={styles.section}>
          <SectionHeader title="请联系我" />
          <View style={[styles.card, { backgroundColor: systemColors.secondaryBackground }]}>
            {CONTACT_LINES.map((line, index) => (
              <Text
                key={line}
                variant="body"
                color={index === 0 ? systemColors.label : systemColors.secondaryLabel}
                selectable
                style={styles.contactLine}
              >
                {line}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="引用与致谢" />
          <View style={[styles.card, { backgroundColor: systemColors.secondaryBackground }]}>
            {CREDIT_LINES.map((line) => (
              <Text
                key={line}
                variant="body"
                color={systemColors.secondaryLabel}
                style={styles.paragraph}
              >
                {line}
              </Text>
            ))}
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 672,
    alignSelf: 'center',
    flexGrow: 1,
    paddingHorizontal: spacing[4],
    paddingTop: spacing[4],
    gap: spacing[6],
  },
  hero: {
    alignItems: 'center',
    ...cardCorners,
    paddingHorizontal: spacing[5],
    paddingVertical: spacing[8],
  },
  heroLogo: {
    marginBottom: spacing[4],
  },
  heroTitle: {
    textAlign: 'center',
    fontWeight: '800',
  },
  heroBody: {
    marginTop: spacing[3],
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    gap: spacing[2],
  },
  card: {
    ...cardCorners,
    padding: spacing[4],
  },
  contactLine: {
    lineHeight: 22,
    marginBottom: spacing[1],
  },
  paragraph: {
    lineHeight: 21,
    marginBottom: spacing[2],
  },
});