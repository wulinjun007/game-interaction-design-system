/* 每个组件对应的演示：按 Figma 变体逐个展示，并在图注中标出变体名 */
import type { ComponentType, ReactNode } from 'react';
import {
  Arrow,
  Avatar,
  AvatarFrame,
  AvatarStatus,
  BackTitle,
  BaseLayout,
  BasePlate,
  BottomNavButton,
  Card,
  Checkbox,
  CloseButton,
  CollapseArrow,
  ConfirmCancel,
  CornerTag,
  CountdownTag,
  CurrencyBar,
  Caption,
  CurrencyIcon,
  Dialog,
  DialogL,
  DialogM,
  DialogS,
  DownloadProgress,
  EmptyState,
  FullDialog,
  GameButton,
  HorizontalButton,
  HorizontalTabs,
  IconButton,
  Input,
  ItemFrame,
  ItemIcon,
  Lane,
  Loading,
  Mask,
  MallTag,
  MiniNav,
  NavIcon,
  PageIndicator,
  PrimaryNav,
  PayButton,
  Price,
  QualityBar,
  Radio,
  RankFrame,
  RewardDialog,
  RewardItem,
  RulesDialog,
  Screen,
  SearchButton,
  SearchInput,
  SecondaryNav,
  SegmentedControl,
  Select,
  Share,
  SkinNameplate,
  SpecialNav,
  Stepper,
  StoryBubble,
  StoryOverlay,
  SummonSkill,
  Switch,
  TeamAvatar,
  TeamInfo,
  Tip,
  TopCategory,
  TopHorizontalButton,
  TitleButton,
  Toast,
  TutorialDialog,
  ActivityDialog,
  YellowDot,
} from '@/components/game-ui';
import {
  Bell,
  Crown,
  Gift,
  Home,
  Map,
  MessageSquare,
  Plus,
  Settings,
  Shield,
  Sparkles,
  Star,
  Swords,
  Trophy,
  User,
  Zap,
} from 'lucide-react';
import { Fit, Group, Item } from '@/docs/stage';

type Demo = ComponentType;

/* ------------------------------------------------------------ controls */
const button: Demo = () => (
  <div className="demo demo--col">
    <Group title="一级按钮 54px · 圆角 12">
      <Item label="蓝色 · 默认"><GameButton level={1}>确定</GameButton></Item>
      <Item label="黄色 · 默认"><GameButton level={1} color="yellow">确定</GameButton></Item>
      <Item label="蓝色 · 置灰"><GameButton level={1} state="disabled">确定</GameButton></Item>
      <Item label="黄色 · 置灰"><GameButton level={1} color="yellow" state="disabled">确定</GameButton></Item>
    </Group>
    <Group title="二级按钮 46px · 三段式立体">
      <Item label="蓝色 · 默认"><GameButton level={2}>确定</GameButton></Item>
      <Item label="黄色 · 默认"><GameButton level={2} color="yellow">确定</GameButton></Item>
      <Item label="黄色 · 高亮"><GameButton level={2} color="yellow" state="highlight">确定</GameButton></Item>
      <Item label="蓝色 · 置灰"><GameButton level={2} state="disabled">确定</GameButton></Item>
      <Item label="黄色 · 置灰"><GameButton level={2} color="yellow" state="disabled">确定</GameButton></Item>
    </Group>
    <Group title="三级按钮 40px · 胶囊">
      <Item label="蓝色 · 默认"><GameButton level={3}>确定</GameButton></Item>
      <Item label="黄色 · 默认"><GameButton level={3} color="yellow">确定</GameButton></Item>
      <Item label="蓝色 · 置灰"><GameButton level={3} state="disabled">确定</GameButton></Item>
      <Item label="黄色 · 置灰"><GameButton level={3} color="yellow" state="disabled">确定</GameButton></Item>
      <Item label="进行中"><GameButton level={3} state="progress">进行中</GameButton></Item>
      <Item label="使用中"><GameButton level={3} state="inuse">使用中</GameButton></Item>
    </Group>
    <Group title="四级按钮 36px（底色待确认）">
      <Item label="蓝色"><GameButton level={4}>查看</GameButton></Item>
      <Item label="黄色"><GameButton level={4} color="yellow">查看</GameButton></Item>
      <Item label="蓝色 · 置灰"><GameButton level={4} state="disabled">查看</GameButton></Item>
      <Item label="黄色 · 置灰"><GameButton level={4} color="yellow" state="disabled">查看</GameButton></Item>
    </Group>
    <Group title="五级按钮 32px · 文字按钮（底色待确认）">
      <Item label="蓝色"><GameButton level={5}>详情</GameButton></Item>
      <Item label="黄色"><GameButton level={5} color="yellow">详情</GameButton></Item>
    </Group>
  </div>
);

const confirmCancel: Demo = () => (
  <div className="demo g-root">
    <Item label="确认 · 默认"><ConfirmCancel type="confirm" /></Item>
    <Item label="取消 · 默认"><ConfirmCancel type="cancel" /></Item>
    <Item label="确认 · 置灰"><ConfirmCancel type="confirm" disabled /></Item>
    <Item label="取消 · 置灰"><ConfirmCancel type="cancel" disabled /></Item>
  </div>
);

const payButton: Demo = () => (
  <div className="demo demo--col">
    <Group title="一级付费按钮 240×54 · 黄色（主推）">
      <Item label="货币 + 价格"><PayButton level={1} currency="coupon" price={294} originalPrice={527} /></Item>
      <Item label="宝石 + 价格"><PayButton level={1} currency="gem" price={5} /></Item>
      <Item label="价格 + 划线原价"><PayButton level={1} price={999} originalPrice={1232} /></Item>
      <Item label="图标 + 文本"><PayButton level={1} icon>购买</PayButton></Item>
      <Item label="禁用"><PayButton level={1} currency="gem" price={5} disabled /></Item>
    </Group>
    <Group title="一级付费按钮 · 蓝色">
      <Item label="货币 + 价格"><PayButton level={1} color="blue" currency="coupon" price={294} originalPrice={527} /></Item>
      <Item label="图标 + 999"><PayButton level={1} color="blue" icon price={999} originalPrice={1232} /></Item>
      <Item label="禁用"><PayButton level={1} color="blue" currency="gem" price={5} disabled /></Item>
    </Group>
    <Group title="二级付费按钮 180×46">
      <Item label="黄色"><PayButton level={2} currency="coupon" price={5} /></Item>
      <Item label="蓝色"><PayButton level={2} color="blue" currency="gem" price={5} /></Item>
      <Item label="黄色 · 禁用"><PayButton level={2} currency="coupon" price={5} disabled /></Item>
      <Item label="蓝色 · 禁用"><PayButton level={2} color="blue" price={999} originalPrice={1232} disabled /></Item>
    </Group>
  </div>
);

const iconButton: Demo = () => (
  <div className="demo g-root">
    <Item label="大 92×78"><IconButtonLarge /></Item>
    <Item label="中 92×73"><IconButtonMedium /></Item>
    <Item label="小 30×30"><IconButtonSmall /></Item>
  </div>
);
function IconButtonLarge() { return <IconBtn size="large" />; }
function IconButtonMedium() { return <IconBtn size="medium" />; }
function IconButtonSmall() { return <IconBtn size="small" />; }
function IconBtn({ size }: { size: 'large' | 'medium' | 'small' }) {
  return <IconButton size={size} icon={size === 'small' ? <Plus size={18} strokeWidth={3} /> : <Gift size={size === 'large' ? 26 : 24} />} label={size === 'small' ? undefined : '查看活动'} />;
}

const hButton: Demo = () => (
  <div className="demo g-root">
    <Item label="常规状态"><HorizontalButton>好友</HorizontalButton></Item>
    <Item label="常规 + 图标"><HorizontalButton icon={<User size={20} />}>好友</HorizontalButton></Item>
    <Item label="有新内容状态"><HorizontalButton hasNewContent dot icon={<User size={20} />}>好友</HorizontalButton></Item>
  </div>
);

const topHorizontalButton: Demo = () => (
  <div className="demo g-root">
    <Item label="Status=Unseen · 占位" placeholder><TopHorizontalButton label="横向顶部按钮" unseen /></Item>
    <Item label="State=Default · 占位" placeholder><TopHorizontalButton label="横向顶部按钮" /></Item>
  </div>
);

const checkbox: Demo = () => <TogglePair render={(checked) => <Checkbox checked={checked} />} a="未选中" b="选中" />;
const radio: Demo = () => <TogglePair render={(checked) => <Radio checked={checked} />} a="未选中" b="选中" />;
const switchDemo: Demo = () => (
  <div className="demo g-root">
    <Item label="关闭"><Switch checked={false} /></Item>
    <Item label="开启"><Switch checked /></Item>
    <Item label="可点击切换"><Switch defaultChecked /></Item>
  </div>
);
function TogglePair({ render, a, b }: { render: (checked: boolean) => ReactNode; a: string; b: string }) {
  return (
    <div className="demo g-root">
      <Item label={a}>{render(false)}</Item>
      <Item label={b}>{render(true)}</Item>
    </div>
  );
}

const segmented: Demo = () => (
  <div className="demo demo--col">
    <Group title="大 129×40 · 三个标签"><SegmentedControl size="large" options={['全部', '进行中', '已结束']} /></Group>
    <Group title="大 · 两个标签"><SegmentedControl size="large" options={['规则', '教程']} /></Group>
    <Group title="小 88×32 · 三个标签"><SegmentedControl size="small" options={['推荐', '热度', '最新']} /></Group>
    <Group title="小 · 两个标签"><SegmentedControl size="small" options={['好友', '公会']} defaultValue="公会" /></Group>
  </div>
);

const stepper: Demo = () => (
  <div className="demo demo--col">
    <Group title="默认"><Stepper defaultValue={1} min={0} max={10} /></Group>
    <Group title="无法向下减"><Stepper value={0} min={0} max={10} /></Group>
    <Group title="无法向上加"><Stepper value={10} min={0} max={10} /></Group>
  </div>
);

/* -------------------------------------------------------------- input */
const input: Demo = () => (
  <div className="demo demo--col">
    <Group title="小输入框（胶囊形，宽度自适应）">
      <Input size="small" placeholder="请输入" />
      <Input size="small" defaultValue="已输入内容" />
    </Group>
    <Group title="中输入框 632×58">
      <Input size="medium" placeholder="请输入" />
      <Input size="medium" defaultValue="已输入内容" />
    </Group>
    <Group title="大输入框（高度待确认）">
      <Input size="large" placeholder="请输入" />
      <Input size="large" defaultValue="已输入内容" />
    </Group>
  </div>
);

const searchInput: Demo = () => (
  <div className="demo demo--col">
    <Group title="搜索框 · 小 42（无 / 有清空图标）">
      <SearchInput size="small" placeholder="搜索" />
      <SearchInput size="small" defaultValue="好友昵称" />
    </Group>
    <Group title="搜索框 · 大 58">
      <SearchInput size="large" placeholder="搜索" />
      <SearchInput size="large" defaultValue="好友昵称" />
    </Group>
    <Group title="带按钮搜索框 · 小">
      <SearchInput size="small" withButton placeholder="搜索" />
      <SearchInput size="small" withButton defaultValue="好友昵称" />
    </Group>
    <Group title="带按钮搜索框 · 大">
      <SearchInput size="large" withButton placeholder="输入好友昵称搜索" />
      <SearchInput size="large" withButton defaultValue="好友昵称" />
    </Group>
  </div>
);

const searchButton: Demo = () => (
  <div className="demo g-root">
    <Item label="Small 42×42"><SearchButton size="small" /></Item>
    <Item label="Medium 58×58"><SearchButton size="medium" /></Item>
  </div>
);

const select: Demo = () => (
  <div className="demo g-root" style={{ alignItems: 'flex-start' }}>
    <Item label="向下展开 · 默认"><Select options={['全部', '进行中', '已结束']} direction="down" defaultValue="全部" /></Item>
    <Item label="向下展开 · 已展开"><Select options={['全部', '进行中', '已结束']} direction="down" defaultValue="全部" defaultOpen /></Item>
    <Item label="禁用"><Select options={['全部', '进行中', '已结束']} direction="down" defaultValue="全部" disabled /></Item>
    <Item label="向上展开 · 已展开"><Select options={['全部', '进行中', '已结束']} direction="up" defaultValue="全部" defaultOpen /></Item>
  </div>
);

/* --------------------------------------------------------- navigation */
const tabs: Demo = () => (
  <div className="demo demo--col">
    <Group title="纯文本 · 大横向导航（高 74，文字 20）">
      <HorizontalTabs items={[{ key: 'a', label: '推荐' }, { key: 'b', label: '全部' }, { key: 'c', label: '限时' }]} />
    </Group>
    <Group title="纯文本 · 小横向导航">
      <HorizontalTabs items={[{ key: 'a', label: '皮肤' }, { key: 'b', label: '语音' }, { key: 'c', label: '动作' }]} value="b" />
    </Group>
    <Group title="带大图标 96×61（图标为占位）">
      <HorizontalTabs variant="icon-lg" items={[{ key: 'a', label: '战绩', icon: <Trophy size={30} /> }, { key: 'b', label: '资产', icon: <Sparkles size={30} /> }]} />
    </Group>
    <Group title="带小图标 44×47（图标为占位）">
      <HorizontalTabs variant="icon-sm" items={[{ key: 'a', label: <Bell size={22} /> }, { key: 'b', label: <MessageSquare size={22} /> }, { key: 'c', label: <Settings size={22} /> }]} value="a" />
    </Group>
  </div>
);

const navPrimary: Demo = () => (
  <div className="demo demo--col">
    <Group title="图标 + 文本（图标为占位）">
      <PrimaryNavDemo />
    </Group>
  </div>
);
function PrimaryNavDemo() {
  return (
    <>
      <PrimaryNav value="home" items={[{ key: 'home', label: '首页', icon: <Home size={44} /> }, { key: 'hero', label: '英雄', icon: <Swords size={44} /> }, { key: 'bag', label: '背包', icon: <Gift size={44} /> }]} />
      <PrimaryNav value="" items={[{ key: 'a', label: '未选中项', icon: <Map size={44} /> }]} />
    </>
  );
}

const navSecondary: Demo = () => (
  <div className="demo g-root">
    <SecondaryNav
      value="all"
      items={[
        { key: 'all', label: '全部', parent: true },
        { key: 'hero', label: '英雄', parent: true, arrow: 'up' },
        { key: 'skin', label: '皮肤', child: true },
        { key: 'voice', label: '语音', child: true },
        { key: 'equip', label: '装备', parent: true, arrow: 'down' },
      ]}
    />
  </div>
);

const specialNav: Demo = () => (
  <div className="demo g-root">
    <Item label="未选中"><SpecialNav icon={<Swords size={22} />} /></Item>
    <Item label="已选中"><SpecialNav icon={<Swords size={22} />} selected /></Item>
  </div>
);

const miniNav: Demo = () => (
  <div className="demo g-root">
    <Item label="好友 · 已选中" placeholder><MiniNav label="好友" icon={<User size={20} />} selected /></Item>
    <Item label="榜单 · 未选中" placeholder><MiniNav label="榜单" icon={<Trophy size={20} />} /></Item>
  </div>
);
const topCategory: Demo = () => (
  <div className="demo g-root">
    <Item label="好友 · 已选中" placeholder><TopCategoryDemo /></Item>
    <Item label="公会 · 未选中" placeholder><TopCategoryDemo selected={false} /></Item>
  </div>
);
function TopCategoryDemo({ selected = true }: { selected?: boolean }) {
  return <TopCategory label="分类" icon={selected ? <User size={20} /> : <Shield size={20} />} selected={selected} />;
}
const lane: Demo = () => (
  <div className="demo g-root">
    <Item label="全部分路 · 未选中" placeholder><Lane label="全部分路" icon={<Star size={14} />} /></Item>
    <Item label="下游 · 已选中" placeholder><Lane label="下游" icon={<Zap size={14} />} selected /></Item>
  </div>
);
const navIcon: Demo = () => (
  <div className="demo g-root">
    <Item label="图标1 · 未选中" placeholder><NavIcon label="图标1" icon={<Home size={34} />} /></Item>
    <Item label="图标2 · 选中" placeholder><NavIcon label="图标2" icon={<Swords size={34} />} selected /></Item>
  </div>
);

const bottomNav: Demo = () => (
  <div className="demo g-root">
    <Item label="默认"><BottomNavButton icon={<Swords size={26} />} label="Peak" /></Item>
    <Item label="选中"><BottomNavButton icon={<Swords size={26} />} label="Peak" state="selected" /></Item>
    <Item label="禁用"><BottomNavButton icon={<Swords size={26} />} label="Peak" state="disabled" /></Item>
  </div>
);

const backTitle: Demo = () => (
  <div className="demo demo--col">
    <Group title="返回不带按钮"><BackTitle title="活动中心" /></Group>
    <Group title="返回带按钮"><BackTitle title="活动中心" withButton actions={<TopHorizontalButton label="规则" />} /></Group>
  </div>
);

const collapse: Demo = () => (
  <div className="demo g-root">
    <Item label="向上收起 · 发光"><CollapseArrow direction="up" glow /></Item>
    <Item label="向上收起 · 不发光"><CollapseArrow direction="up" /></Item>
    <Item label="向下展开 · 不发光"><CollapseArrow direction="down" /></Item>
  </div>
);

const arrow: Demo = () => (
  <div className="demo g-root">
    <Item label="侧屏浮窗展开 23×43"><Arrow type="side" direction="left" /></Item>
    <Item label="教学切换 30×63 · 左"><Arrow type="tutorial" direction="left" /></Item>
    <Item label="教学切换 30×63 · 右"><Arrow type="tutorial" direction="right" /></Item>
  </div>
);

const pageIndicator: Demo = () => (
  <div className="demo g-root">
    <Item label="4 页 · 当前第 2 页" placeholder><PageIndicator count={4} current={1} /></Item>
  </div>
);

/* ----------------------------------------------------------- display */
const currencyBar: Demo = () => (
  <div className="demo g-root">
    <Item label="点券 · 有加号"><CurrencyBar type="coupon" value="9999" withPlus /></Item>
    <Item label="金币 · 有加号"><CurrencyBar type="gold" value={1234} withPlus /></Item>
    <Item label="宝石 · 有加号 + 黄点"><CurrencyBar type="gem" value="88" withPlus dot /></Item>
  </div>
);
const currencyIcon: Demo = () => (
  <div className="demo g-root">
    <Item label="宝石" placeholder><CurrencyIcon type="gem" size={32} /></Item>
    <Item label="金币" placeholder><CurrencyIcon type="gold" size={32} /></Item>
    <Item label="点券" placeholder><CurrencyIcon type="coupon" size={32} /></Item>
    <Item label="token1" placeholder><CurrencyIcon type="token" size={32} /></Item>
    <Item label="奥义" placeholder><CurrencyIcon type="aoyi" size={32} /></Item>
  </div>
);
const price: Demo = () => (
  <div className="demo g-root">
    <Item label="价格有折扣" placeholder><Price value={294} original={527} currency="coupon" /></Item>
    <Item label="价格"><Price value={527} currency="coupon" /></Item>
  </div>
);
const mallTag: Demo = () => (
  <div className="demo g-root">
    <Item label="新" placeholder><MallTag type="new" /></Item>
    <Item label="热卖" placeholder><MallTag type="hot" /></Item>
    <Item label="折扣" placeholder><MallTag type="discount" text="-50%" /></Item>
    <Item label="倒计时" placeholder><MallTag type="countdown" text="02:30:00" /></Item>
  </div>
);
const cornerTag: Demo = () => (
  <div className="demo g-root">
    <Item label="热卖 + 倒计时"><CornerTag label="热卖" countdown="02:30:00" /></Item>
  </div>
);
const countdownTag: Demo = () => (
  <div className="demo g-root">
    <Item label="天数" placeholder><CountdownTag days={3} /></Item>
    <Item label="倒计时" placeholder><CountdownTag>23:59:59</CountdownTag></Item>
  </div>
);
const yellowDot: Demo = () => (
  <div className="demo g-root">
    <Item label="系统小黄点 36"><YellowDotDemo type="system" /></Item>
    <Item label="活动侧小黄点 34"><YellowDotDemo type="activity" /></Item>
    <Item label="宝箱黄点 40" placeholder><YellowDotDemo type="chest" /></Item>
    <Item label="灯泡黄点 40" placeholder><YellowDotDemo type="bulb" /></Item>
    <Item label="NEW 黄点 44×20" placeholder><YellowDotDemo type="new" /></Item>
    <Item label="数字黄点 48"><YellowDotDemo type="number" /></Item>
  </div>
);
function YellowDotDemo({ type }: { type: 'system' | 'activity' | 'chest' | 'bulb' | 'new' | 'number' }) {
  return <YellowDot type={type} count={type === 'number' ? 2 : undefined} />;
}

const itemIcon: Demo = () => (
  <div className="demo g-root">
    <Item label="大 110 · 紫"><ItemIcon quality="purple" count={999} art={<Star size={44} />} /></Item>
    <Item label="大 · 蓝"><ItemIcon quality="blue" count={1} art={<Shield size={44} />} /></Item>
    <Item label="小 81 · 带名称"><ItemIcon size="small" quality="green" count={5} name="道具名称" art={<Zap size={32} />} /></Item>
    <Item label="小 · 不可领取"><ItemIcon size="small" quality="red" name="不可领取" locked art={<Crown size={32} />} /></Item>
  </div>
);
const qualityBar: Demo = () => (
  <div className="demo g-root" style={{ alignItems: 'flex-start' }}>
    <Item label="紫色（Figma 唯一变体）"><span style={{ width: 110, display: 'block' }}><QualityBar quality="purple" /></span></Item>
    <Item label="白（推断）"><span style={{ width: 110, display: 'block' }}><QualityBar quality="white" /></span></Item>
    <Item label="绿（推断）"><span style={{ width: 110, display: 'block' }}><QualityBar quality="green" /></span></Item>
    <Item label="蓝（推断）"><span style={{ width: 110, display: 'block' }}><QualityBar quality="blue" /></span></Item>
    <Item label="红（推断）"><span style={{ width: 110, display: 'block' }}><QualityBar quality="red" /></span></Item>
  </div>
);
const card: Demo = () => (
  <div className="demo g-root">
    <Item label="造型卡面 170×260 · 待补充素材" placeholder><Card /></Item>
  </div>
);
const skinNameplate: Demo = () => (
  <div className="demo g-root">
    <Item label="神话 142×79" placeholder><SkinNameplate type="myth" /></Item>
    <Item label="稀世 77×43" placeholder><SkinNameplate type="rare" /></Item>
  </div>
);
const downloadProgress: Demo = () => (
  <div className="demo g-root">
    <Item label="未下载"><DownloadProgress state="not-downloaded" text="12.5M" /></Item>
    <Item label="下载中"><DownloadProgress state="downloading" percent={62} text="资源优先下载中" /></Item>
  </div>
);
const caption: Demo = () => (
  <div className="demo g-root">
    <Item label="英文"><CaptionDemo /></Item>
  </div>
);
function CaptionDemo() { return <Caption>Resource pack download in progress</Caption>; }
const itemFrame: Demo = () => (
  <div className="demo g-root">
    <Item label="默认"><ItemFrame><Plus size={18} /></ItemFrame></Item>
    <Item label="Quality 紫"><ItemFrame quality="purple"><Star size={18} /></ItemFrame></Item>
    <Item label="Quality 蓝"><ItemFrame quality="blue"><Shield size={18} /></ItemFrame></Item>
    <Item label="Content=Head"><ItemFrame><User size={18} /></ItemFrame></Item>
  </div>
);

/* ---------------------------------------------------------- identity */
const identity = (render: ReactNode) => {
  const D: Demo = () => <div className="demo g-root">{render}</div>;
  return D;
};
const avatar = identity(<Item label="96×96 · 待补充素材" placeholder><Avatar /></Item>);
const avatarFrame = identity(
  <>
    <Item label="灰色 96" placeholder><AvatarFrame variant="gray" /></Item>
    <Item label="Frame 629 · 83" placeholder><AvatarFrame variant="frame-629" /></Item>
    <Item label="Frame 547 · 97" placeholder><AvatarFrame variant="frame-547" /></Item>
    <Item label="Frame 557 · 97" placeholder><AvatarFrame variant="frame-557" /></Item>
  </>,
);
const avatarStatus = identity(
  <>
    <Item label="在线" placeholder><AvatarStatus online /></Item>
    <Item label="变灰" placeholder><AvatarStatus online={false} /></Item>
  </>,
);
const rankFrame = identity(<Item label="9 个尺寸 305×462 ~ 357×485 · 待补充素材" placeholder><RankFrame /></Item>);
const summonSkill = identity(
  <div className="demo-row">
    {Array.from({ length: 5 }, (_, i) => (
      <Item key={i} label={`技能 ${i + 1}`} placeholder><SummonSkill art={<Zap size={30} />} /></Item>
    ))}
  </div>,
);
const teamAvatar = identity(
  <>
    <Item label="位置为空 110×151" placeholder><TeamAvatar role="empty" /></Item>
    <Item label="房主 110×151" placeholder><TeamAvatar role="owner" /></Item>
    <Item label="队员 160×177" placeholder><TeamAvatar role="member" /></Item>
  </>,
);
const teamInfo = identity(
  <>
    <Item label="配对中" placeholder><TeamInfo state="matching" /></Item>
    <Item label="离线" placeholder><TeamInfo state="offline" /></Item>
    <Item label="在线 · 败方 MVP 235×75" placeholder><TeamInfo state="lose" /></Item>
    <Item label="在线 · 胜方 MVP 241×73" placeholder><TeamInfo state="win" /></Item>
  </>,
);

/* ---------------------------------------------------------- feedback */
const toast: Demo = () => (
  <div className="demo demo--col">
    <Group title="一行 102">
      <Fit><Toast>资源优先下载中，下载成功后方可查看</Toast></Fit>
    </Group>
    <Group title="两行 135">
      <Fit><Toast style={{ width: 1137 }}>你的网络不太顺畅，请检查网络后重试。若问题持续出现，可前往「设置 › 网络」切换节点后再试。</Toast></Fit>
    </Group>
    <Group title="三行 165">
      <Fit>
        <Toast style={{ width: 1137 }}>
          活动奖励将在 24 小时内陆续发放到你的邮箱，请注意查收。若未收到，请尝试重新登录或联系客服。感谢你的理解与支持，祝你游戏愉快！活动期间获得的道具均为绑定状态，无法交易或赠与他人，请在有效期内使用。
        </Toast>
      </Fit>
    </Group>
  </div>
);
const tip: Demo = () => (
  <div className="demo g-root">
    <Item label="Tip"><Tip>好友申请已发送</Tip></Item>
    <Item label="长文本"><Tip>该道具只能在活动期间内使用，过期后将自动回收</Tip></Item>
  </div>
);
const loading: Demo = () => (
  <div className="demo g-root">
    <Item label="没有文本"><Loading /></Item>
    <Item label="有文本"><Loading text="加载中" /></Item>
  </div>
);
const empty: Demo = () => (
  <div className="demo g-root">
    <Item label="有文本"><EmptyState text="暂无数据" /></Item>
    <Item label="无文本"><EmptyState /></Item>
  </div>
);
const close: Demo = () => (
  <div className="demo g-root" style={{ background: 'var(--g-bg-screen)', padding: 16, borderRadius: 8 }}>
    <Item label="小 21×21"><CloseButton size="small" /></Item>
    <Item label="大 47×47"><CloseButton size="large" /></Item>
  </div>
);

/* ---------------------------------------------------------- overlays */
const dialog: Demo = () => (
  <div className="demo demo--col">
    <Group title="S 786×403 / M 786×518 / L 1154×630">
      <Fit>
        <div className="demo-row g-root">
          <Dialog size="s" title="三级弹窗 S" footer={<><GameButton level={2}>取消</GameButton><GameButton level={2} color="yellow">确定</GameButton></>}>弹窗正文内容</Dialog>
          <Dialog size="m" title="二级弹窗 M" footer={<GameButton level={1} color="yellow">确定</GameButton>}>弹窗正文内容</Dialog>
        </div>
      </Fit>
      <Fit>
        <Dialog size="l" title="一级弹窗 L">弹窗正文内容</Dialog>
      </Fit>
    </Group>
  </div>
);
const dialogS: Demo = () => (
  <div className="demo demo--col">
    <Fit>
      <div className="demo-row g-root">
        <DialogS variant="two-buttons" title="两个按钮 · 右上角有关闭">确认要领取该奖励吗？</DialogS>
        <DialogS variant="single-with-check" title="单个按钮有勾选">首次进入将播放新手教学</DialogS>
        <DialogS variant="type-5" title="弹窗常用类型 5（待说明）">内容待补充</DialogS>
      </div>
    </Fit>
  </div>
);
const dialogM: Demo = () => (
  <div className="demo demo--col">
    <Fit>
      <div className="demo-row g-root">
        <DialogM variant="single" title="单个按钮">购买成功</DialogM>
        <DialogM variant="two-buttons" title="两个按钮">确认要分解该道具吗？</DialogM>
        <DialogM variant="purchase" title="购买道具（布局待补充）">道具 + 价格</DialogM>
        <DialogM variant="rules" title="规则弹窗">规则正文</DialogM>
      </div>
    </Fit>
  </div>
);
const dialogL: Demo = () => (
  <div className="demo demo--col">
    <Fit>
      <DialogL layout="sidebar" title="活动" sidebar={[{ key: 'a', label: '全部' }, { key: 'b', label: '进行中' }, { key: 'c', label: '已结束' }]}>内容区</DialogL>
    </Fit>
    <Fit>
      <DialogL layout="tabs" title="商城" tabs={[{ key: 'a', label: '推荐' }, { key: 'b', label: '皮肤' }, { key: 'c', label: '英雄' }]}>内容区</DialogL>
    </Fit>
  </div>
);
const rulesDialog: Demo = () => (
  <div className="demo demo--col">
    <Fit>
      <RulesDialog tabs={['规则', '教程']} active="规则">
        <p>1. 活动期间完成指定任务即可获得奖励。</p>
        <p>2. 奖励将在 24 小时内发放至邮箱。</p>
        <p>3. 活动道具均为绑定，不可交易。</p>
        <p>4. 本活动最终解释权归运营团队所有。</p>
      </RulesDialog>
    </Fit>
  </div>
);
const fullDialog: Demo = () => (
  <div className="demo demo--col">
    <Fit><FullDialog title="通屏弹窗（占位）" /></Fit>
  </div>
);
const activityDialog: Demo = () => (
  <div className="demo demo--col">
    <Fit><ActivityDialog section="rules">（内部结构待补充）</ActivityDialog></Fit>
  </div>
);
const tutorialDialog: Demo = () => (
  <div className="demo demo--col">
    <Fit>
      <Screen>
        <Mask />
        <div style={{ position: 'absolute', left: 112, top: 32 }}>
          <TutorialDialog page={0} total={3}>教学插图区（待补充）</TutorialDialog>
        </div>
      </Screen>
    </Fit>
  </div>
);
const share: Demo = () => (
  <div className="demo demo--col">
    <Fit><Share variant="system" /></Fit>
  </div>
);
const storyOverlay: Demo = () => (
  <div className="demo demo--col">
    <Group title="单人 / 双人左 / 双人右">
      <Fit>
        <div className="demo-row g-root">
          <StoryOverlay layout="single" speaker="旁白" text="风暴正在逼近，召唤师，请做好准备。" />
          <StoryOverlay layout="double-left" speaker="角色 A" text="这一战，我们不能退。" figure="立绘 A" />
          <StoryOverlay layout="double-right" speaker="角色 B" text="那就一起上吧。" figure="立绘 B" />
        </div>
      </Fit>
    </Group>
  </div>
);
const storyBubble: Demo = () => (
  <div className="demo g-root" style={{ alignItems: 'flex-start', padding: 20 }}>
    <Item label="单人 / 双人左"><StoryBubble speaker="角色名" side="left">这里是对话正文，最多显示三行，超出请翻页。</StoryBubble></Item>
    <Item label="双人右"><StoryBubble speaker="角色名" side="right">这里是对话正文，最多显示三行，超出请翻页。</StoryBubble></Item>
  </div>
);
const reward: Demo = () => (
  <div className="demo demo--col">
    <Group title="一个按钮 / 点击空白处继续 × 1 个 / 10 个奖励">
      <Fit>
        <div className="demo-row g-root">
          <RewardDialog count={1} />
          <RewardDialog count={10} continueOnClick />
        </div>
      </Fit>
    </Group>
  </div>
);
const rewardItem = identity(<Item label="英雄 3 等 · 待补充素材" placeholder><RewardItem name="英雄" /></Item>);
const titleButton: Demo = () => (
  <div className="demo g-root">
    <Item label="设置"><TitleButton icon={<Settings size={24} />} label="设置" /></Item>
    <Item label="设置 + 黄点"><TitleButton icon={<Settings size={24} />} label="设置" showDot /></Item>
  </div>
);
const mask: Demo = () => (
  <div className="demo demo--col">
    <Fit>
      <Screen>
        <div className="g-root" style={{ position: 'absolute', left: 40, top: 30, color: '#fff' }}>
          <h3 style={{ margin: 0 }}>遮罩下层内容</h3>
          <GameButton level={2}>按钮</GameButton>
        </div>
        <Mask />
        <div style={{ position: 'absolute', left: 247, top: 101 }}>
          <Dialog size="s" title="遮罩上层" footer={<GameButton level={2} color="yellow">确定</GameButton>}>遮罩 #1C1A42 → #322F61</Dialog>
        </div>
      </Screen>
    </Fit>
  </div>
);

/* --------------------------------------------------------- templates */
const screenLayout: Demo = () => (
  <div className="demo demo--col">
    <Group title="窄屏 1280×720（S 级弹窗位置 247,101）">
      <Fit>
        <Screen>
          <ScreenGuides />
          <div style={{ position: 'absolute', left: 247, top: 101, opacity: 0.9 }}>
            <Dialog size="s" title="S" footer={null}>786×403</Dialog>
          </div>
        </Screen>
      </Fit>
    </Group>
    <Group title="宽屏 1560×720（左右各扩展 140）">
      <Fit>
        <Screen width={1560} height={720}>
          <ScreenGuides />
          <div style={{ position: 'absolute', left: 387, top: 101, opacity: 0.9 }}>
            <Dialog size="s" title="S" footer={null}>786×403</Dialog>
          </div>
        </Screen>
      </Fit>
    </Group>
  </div>
);
function ScreenGuides() {
  return (
    <>
      <div style={{ position: 'absolute', inset: '0 140px', borderLeft: '1px dashed #4b62e1', borderRight: '1px dashed #4b62e1' }} />
      <span style={{ position: 'absolute', right: 148, top: 8, color: '#6f79a8', fontSize: 12 }}>+140</span>
      <span style={{ position: 'absolute', left: 148, top: 8, color: '#6f79a8', fontSize: 12 }}>+140</span>
    </>
  );
}
const baseLayout = identity(<Fit><BaseLayout /></Fit>);
const baseplate = identity(<Fit><BasePlate /></Fit>);

export const demos: Record<string, Demo> = {
  button,
  'confirm-cancel': confirmCancel,
  'pay-button': payButton,
  'icon-button': iconButton,
  'h-button': hButton,
  'top-horizontal-button': topHorizontalButton,
  checkbox,
  radio,
  switch: switchDemo,
  segmented,
  stepper,
  input,
  'search-input': searchInput,
  'search-button': searchButton,
  select,
  tabs,
  'nav-primary': navPrimary,
  'nav-secondary': navSecondary,
  'special-nav': specialNav,
  'mini-nav': miniNav,
  'top-category': topCategory,
  lane,
  'nav-icon': navIcon,
  'bottom-nav': bottomNav,
  'back-title': backTitle,
  collapse,
  arrow,
  'page-indicator': pageIndicator,
  'currency-bar': currencyBar,
  'currency-icon': currencyIcon,
  price,
  'mall-tag': mallTag,
  'corner-tag': cornerTag,
  'countdown-tag': countdownTag,
  'yellow-dot': yellowDot,
  'item-icon': itemIcon,
  'quality-bar': qualityBar,
  card,
  'skin-nameplate': skinNameplate,
  'download-progress': downloadProgress,
  caption,
  'item-frame': itemFrame,
  avatar,
  'avatar-frame': avatarFrame,
  'avatar-status': avatarStatus,
  'rank-frame': rankFrame,
  'summon-skill': summonSkill,
  'team-avatar': teamAvatar,
  'team-info': teamInfo,
  toast,
  tip,
  loading,
  empty,
  close,
  dialog,
  'dialog-s': dialogS,
  'dialog-m': dialogM,
  'dialog-l': dialogL,
  'rules-dialog': rulesDialog,
  'full-dialog': fullDialog,
  'activity-dialog': activityDialog,
  'tutorial-dialog': tutorialDialog,
  share,
  'story-overlay': storyOverlay,
  'story-bubble': storyBubble,
  reward,
  'reward-item': rewardItem,
  'title-button': titleButton,
  mask,
  'screen-layout': screenLayout,
  'base-layout': baseLayout,
  baseplate,
};
