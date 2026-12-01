// =========================================================================
// DÁN LINK FIREBASE REALTIME DATABASE VÀO ĐÂY NẾU MUỐN ĐỒNG BỘ GIỮA NHIỀU MÁY
// Ví dụ: "https://hoc-cpp-default-rtdb.asia-southeast1.firebasedatabase.app"
// =========================================================================
const FIREBASE_DB_URL = "";

// Danh sách toàn bộ Chủ đề & Bài tập (Mở tự do 100%, không khóa bài)
const TOPICS = [
  {
    id: "topic-1",
    tag: "Chủ đề 1",
    title: "Nhập xuất & Biến cơ bản",
    lesson: `
      <h3>1. Cấu trúc chuẩn của một chương trình C++</h3>
      <p>Mọi chương trình C++ cơ bản đều bắt đầu thực thi từ hàm <code>main()</code>. Thư viện <code>&lt;iostream&gt;</code> cung cấp lệnh nhập <code>cin</code> và xuất <code>cout</code>.</p>
      <pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int a, b;
    cin &gt;&gt; a &gt;&gt; b;       // Nhập 2 số nguyên từ bàn phím
    cout &lt;&lt; a + b;      // In tổng ra màn hình
    return 0;
}</code></pre>
      <h3>2. Các kiểu dữ liệu hay dùng</h3>
      <ul>
        <li><code>int</code>: Số nguyên (lưu được khoảng -2 tỷ đến +2 tỷ).</li>
        <li><code>long long</code>: Số nguyên lớn (dùng khi kết quả vượt quá 2 tỷ).</li>
        <li><code>double</code>: Số thực có dấu phẩy động (ví dụ: <code>3.14</code>).</li>
      </ul>
    `,
    problems: [
      {
        id: "p1-sum",
        title: "Bài 1: Tổng hai số nguyên",
        desc: "Viết chương trình nhập vào hai số nguyên a và b, in ra tổng của chúng.",
        inputDesc: "Hai số nguyên a và b cách nhau bởi dấu cách.",
        outputDesc: "Một số nguyên duy nhất là tổng a + b.",
        starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    // Nhập a, b và in ra a + b\n    \n    return 0;\n}`,
        testCases: [
          { input: "3 5", expected: "8" },
          { input: "-10 25", expected: "15" },
          { input: "100 200", expected: "300" }
        ]
      },
      {
        id: "p1-rect",
        title: "Bài 2: Chu vi & Diện tích HCN",
        desc: "Nhập chiều dài và chiều rộng hình chữ nhật (số nguyên dương). In ra chu vi và diện tích cách nhau 1 dấu cách.",
        inputDesc: "Hai số nguyên dương d và r.",
        outputDesc: "Hai số nguyên: chu vi và diện tích, cách nhau bởi một khoảng trắng.",
        starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int d, r;\n    cin >> d >> r;\n    // In ra chu vi và diện tích\n    \n    return 0;\n}`,
        testCases: [
          { input: "4 3", expected: "14 12" },
          { input: "10 5", expected: "30 50" },
          { input: "7 2", expected: "18 14" }
        ]
      }
    ]
  },
  {
    id: "topic-2",
    tag: "Chủ đề 2",
    title: "Rẽ nhánh & Vòng lặp",
    lesson: `
      <h3>1. Câu lệnh điều kiện if - else</h3>
      <p>Dùng để kiểm tra điều kiện đúng/sai. Lưu ý phép so sánh bằng trong C++ là <code>==</code>, phép chia lấy dư là <code>%</code>.</p>
      <pre><code>if (n % 2 == 0) {
    cout &lt;&lt; "CHAN";
} else {
    cout &lt;&lt; "LE";
}</code></pre>
      <h3>2. Vòng lặp for</h3>
      <pre><code>long long tong = 0;
for (int i = 1; i &lt;= n; i++) {
    tong += i;
}
cout &lt;&lt; tong;</code></pre>
    `,
    problems: [
      {
        id: "p2-even-odd",
        title: "Bài 1: Chẵn hay Lẻ?",
        desc: "Cho một số nguyên N. In ra CHAN nếu N chia hết cho 2, ngược lại in ra LE.",
        inputDesc: "Một số nguyên N.",
        outputDesc: "In ra CHAN hoặc LE (viết hoa).",
        starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    \n    return 0;\n}`,
        testCases: [
          { input: "8", expected: "CHAN" },
          { input: "15", expected: "LE" },
          { input: "0", expected: "CHAN" }
        ]
      },
      {
        id: "p2-sum-n",
        title: "Bài 2: Tổng từ 1 đến N",
        desc: "Tính tổng các số nguyên từ 1 đến N (1 + 2 + ... + N).",
        inputDesc: "Số nguyên dương N (N <= 100000).",
        outputDesc: "Tổng các số từ 1 đến N.",
        starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    // Gợi ý: dùng long long cho biến tổng\n    \n    return 0;\n}`,
        testCases: [
          { input: "5", expected: "15" },
          { input: "10", expected: "55" },
          { input: "100000", expected: "5000050000" }
        ]
      }
    ]
  },
  {
    id: "topic-3",
    tag: "Chủ đề 3",
    title: "Mảng một chiều",
    lesson: `
      <h3>1. Khai báo và duyệt mảng trong C++</h3>
      <p>Mảng lưu trữ nhiều phần tử cùng kiểu dữ liệu liên tiếp nhau. Chỉ số mảng bắt đầu từ <code>0</code> đến <code>n - 1</code>.</p>
      <pre><code>int n;
cin &gt;&gt; n;
int a[1005];
for (int i = 0; i &lt; n; i++) {
    cin &gt;&gt; a[i];
}</code></pre>
      <h3>2. Tìm giá trị lớn nhất trong mảng</h3>
      <p>Khởi tạo <code>maxVal = a[0]</code>, sau đó duyệt qua từng phần tử; nếu <code>a[i] &gt; maxVal</code> thì cập nhật <code>maxVal = a[i]</code>.</p>
    `,
    problems: [
      {
        id: "p3-max-arr",
        title: "Bài 1: Tìm số lớn nhất trong mảng",
        desc: "Cho mảng gồm N số nguyên. Hãy tìm và in ra giá trị lớn nhất trong mảng đó.",
        inputDesc: "Dòng 1 chứa số nguyên N. Dòng 2 chứa N số nguyên.",
        outputDesc: "Số nguyên lớn nhất trong mảng.",
        starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1005];\n    for (int i = 0; i < n; i++) cin >> a[i];\n    \n    return 0;\n}`,
        testCases: [
          { input: "5\n3 9 1 7 4", expected: "9" },
          { input: "4\n-10 -3 -25 -7", expected: "-3" },
          { input: "1\n42", expected: "42" }
        ]
      },
      {
        id: "p3-count-even",
        title: "Bài 2: Đếm số chẵn trong mảng",
        desc: "Đếm xem trong mảng N số nguyên có bao nhiêu phần tử là số chẵn.",
        inputDesc: "Dòng 1 chứa N. Dòng 2 chứa N số nguyên.",
        outputDesc: "Số lượng số chẵn trong mảng.",
        starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1005];\n    for (int i = 0; i < n; i++) cin >> a[i];\n    \n    return 0;\n}`,
        testCases: [
          { input: "5\n1 2 4 7 8", expected: "3" },
          { input: "3\n1 3 5", expected: "0" },
          { input: "4\n0 -2 10 9", expected: "3" }
        ]
      }
    ]
  },
  {
    id: "topic-4",
    tag: "Chủ đề 4",
    title: "Xâu & Mảng ký tự (String & Char)",
    lesson: `
      <h3>1. Mảng ký tự (char[]) vs Kiểu xâu (std::string)</h3>
      <p>Bạn có thể lưu chuỗi văn bản bằng mảng ký tự kiểu C (<code>char s[1005];</code> kết thúc bằng <code>'\\0'</code>) hoặc dùng thư viện chuẩn <code>&lt;string&gt;</code>.</p>
      <pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    string s;
    getline(cin, s); // Đọc cả dòng bao gồm cả dấu cách!
    cout &lt;&lt; "Do dai: " &lt;&lt; s.length() &lt;&lt; endl;
    
    // Duyệt từng ký tự trong xâu
    for (int i = 0; i &lt; s.length(); i++) {
        if (s[i] &gt;= 'a' &amp;&amp; s[i] &lt;= 'z') {
            s[i] = s[i] - 32; // Đổi chữ thường thành IN HOA theo mã ASCII
        }
    }
    cout &lt;&lt; s;
    return 0;
}</code></pre>
      <h3>2. Mẹo xử lý ký tự hay gặp</h3>
      <ul>
        <li><code>'0'</code> đến <code>'9'</code> có mã ASCII liên tiếp nhau: muốn đổi ký tự số sang giá trị số nguyên, lấy <code>c - '0'</code>.</li>
        <li><code>s.length()</code> trả về độ dài của <code>string</code>. Với mảng ký tự <code>char a[]</code>, dùng <code>strlen(a)</code> (thư viện <code>&lt;cstring&gt;</code>).</li>
      </ul>
    `,
    problems: [
      {
        id: "p4-count-upper",
        title: "Bài 1: Đếm chữ cái IN HOA",
        desc: "Nhập vào một xâu ký tự (có thể chứa dấu cách, chữ số và ký tự đặc biệt). Đếm xem có bao nhiêu chữ cái tiếng Anh IN HOA ('A'..'Z').",
        inputDesc: "Một dòng chứa xâu ký tự s (độ dài <= 1000).",
        outputDesc: "Một số nguyên là số lượng chữ cái in hoa.",
        starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    // Đếm các ký tự từ 'A' đến 'Z'\n    \n    return 0;\n}`,
        testCases: [
          { input: "Hoc Code C++ Vui Qua!", expected: "5" },
          { input: "lap trinh 2026", expected: "0" },
          { input: "UNETI IT CLUB", expected: "11" }
        ]
      },
      {
        id: "p4-palindrome",
        title: "Bài 2: Kiểm tra xâu đối xứng (Palindrome)",
        desc: "Xâu đối xứng là xâu đọc xuôi hay đọc ngược đều giống nhau (ví dụ: 'madam', 'abba'). Nhập một xâu không dấu cách, in ra YES nếu đối xứng, ngược lại in ra NO.",
        inputDesc: "Một xâu ký tự s không chứa khoảng trắng.",
        outputDesc: "In ra YES hoặc NO.",
        starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n    // So sánh s[i] với s[n - 1 - i]\n    \n    return 0;\n}`,
        testCases: [
          { input: "madam", expected: "YES" },
          { input: "hello", expected: "NO" },
          { input: "abccba", expected: "YES" },
          { input: "a", expected: "YES" }
        ]
      },
      {
        id: "p4-sum-digits",
        title: "Bài 3: Tổng các chữ số trong xâu",
        desc: "Cho một xâu lẫn lộn chữ cái và chữ số (ví dụ: 'a1b2c3'). Hãy tính tổng giá trị tất cả các chữ số xuất hiện trong xâu đó (1 + 2 + 3 = 6).",
        inputDesc: "Một xâu ký tự s không chứa khoảng trắng.",
        outputDesc: "Tổng các chữ số có trong xâu.",
        starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n    // Gợi ý: nếu s[i] >= '0' && s[i] <= '9' thì cộng (s[i] - '0')\n    \n    return 0;\n}`,
        testCases: [
          { input: "a1b2c3", expected: "6" },
          { input: "Cpp2026Pro9", expected: "19" },
          { input: "KhongCoSoNao", expected: "0" }
        ]
      }
    ]
  }
];

// Âm thanh phản hồi Web Audio API
const SoundFX = {
  enabled: true,
  ctx: null,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  },
  playTone(freq, type, duration, delay = 0, vol = 0.12) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
    gain.gain.setValueAtTime(vol, this.ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime + delay);
    osc.stop(this.ctx.currentTime + delay + duration);
  },
  pass() {
    this.playTone(523.25, "triangle", 0.14, 0);
    this.playTone(659.25, "triangle", 0.14, 0.09);
    this.playTone(783.99, "triangle", 0.25, 0.18);
  },
  error() {
    this.playTone(196.0, "sawtooth", 0.16, 0, 0.08);
    this.playTone(155.56, "sawtooth", 0.24, 0.12, 0.08);
  }
};

// =========================================================================
// QUẢN LÝ TÀI KHOẢN & LƯU DANH SÁCH BÀI ĐÃ GIẢI
// =========================================================================
let currentUser = JSON.parse(localStorage.getItem("cpp_arena_user")) || null;

function getStorageKey() {
  return currentUser ? `cpp_arena_data_${currentUser.safeKey}` : "cpp_arena_data_guest";
}

let state = JSON.parse(localStorage.getItem(getStorageKey())) || {
  streak: 0,
  solvedProblems: []
};

function sanitizeKey(name) {
  return name.trim().toLowerCase().replace(/[.#$\[\]\/\\]/g, "_");
}

function getTotalProblemsCount() {
  return TOPICS.reduce((sum, topic) => sum + topic.problems.length, 0);
}

async function saveState() {
  localStorage.setItem(getStorageKey(), JSON.stringify(state));

  if (currentUser && FIREBASE_DB_URL.trim() !== "") {
    const cleanUrl = FIREBASE_DB_URL.replace(/\/$/, "");
    try {
      await fetch(`${cleanUrl}/users/${currentUser.safeKey}.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: currentUser.username,
          pin: currentUser.pin,
          streak: state.streak || 0,
          solvedProblems: state.solvedProblems || [],
          updatedAt: Date.now()
        })
      });
    } catch (e) {
      console.warn("Lỗi đồng bộ Firebase:", e);
    }
  }
}

async function handleLoginAndSync() {
  const rawName = document.getElementById("auth-username").value.trim();
  const pin = document.getElementById("auth-pin").value.trim();
  const statusEl = document.getElementById("auth-status");

  if (!rawName || rawName.length < 2) {
    statusEl.style.color = "var(--red-text)";
    statusEl.textContent = "❌ Tên hiển thị phải có ít nhất 2 ký tự.";
    return;
  }
  if (!/^\d{4}$/.test(pin)) {
    statusEl.style.color = "var(--red-text)";
    statusEl.textContent = "❌ Mã PIN phải gồm đúng 4 chữ số (VD: 1234).";
    return;
  }

  const safeKey = sanitizeKey(rawName);
  statusEl.style.color = "var(--accent)";
  statusEl.textContent = "⏳ Đang kiểm tra tài khoản...";

  if (FIREBASE_DB_URL.trim() !== "") {
    const cleanUrl = FIREBASE_DB_URL.replace(/\/$/, "");
    try {
      const res = await fetch(`${cleanUrl}/users/${safeKey}.json`);
      const cloudData = await res.json();

      if (cloudData) {
        if (String(cloudData.pin) !== pin) {
          statusEl.style.color = "var(--red-text)";
          statusEl.textContent = "❌ Tên này đã có người dùng và bạn nhập sai mã PIN!";
          return;
        }
        currentUser = { username: cloudData.username || rawName, safeKey, pin };
        state = {
          streak: cloudData.streak || 0,
          solvedProblems: cloudData.solvedProblems || []
        };
        localStorage.setItem("cpp_arena_user", JSON.stringify(currentUser));
        localStorage.setItem(getStorageKey(), JSON.stringify(state));

        statusEl.style.color = "var(--green-text)";
        statusEl.textContent = `✅ Chào mừng ${currentUser.username} quay lại! Đã tải tiến độ từ mây.`;
      } else {
        currentUser = { username: rawName, safeKey, pin };
        localStorage.setItem("cpp_arena_user", JSON.stringify(currentUser));
        await saveState();

        statusEl.style.color = "var(--green-text)";
        statusEl.textContent = `🎉 Đã tạo tài khoản "${rawName}" và lưu tiến độ lên mây!`;
      }
      refreshAllUI();
      loadLeaderboard();
    } catch (err) {
      statusEl.style.color = "var(--red-text)";
      statusEl.textContent = "❌ Không kết nối được Firebase. Kiểm tra lại FIREBASE_DB_URL.";
    }
  } else {
    const localSaved = JSON.parse(localStorage.getItem(`cpp_arena_data_${safeKey}`));
    const savedPin = localStorage.getItem(`cpp_arena_pin_${safeKey}`);

    if (savedPin && savedPin !== pin) {
      statusEl.style.color = "var(--red-text)";
      statusEl.textContent = "❌ Sai mã PIN của tài khoản này trên trình duyệt!";
      return;
    }

    currentUser = { username: rawName, safeKey, pin };
    localStorage.setItem("cpp_arena_user", JSON.stringify(currentUser));
    localStorage.setItem(`cpp_arena_pin_${safeKey}`, pin);

    if (localSaved) {
      state = localSaved;
    } else {
      localStorage.setItem(getStorageKey(), JSON.stringify(state));
    }

    statusEl.style.color = "var(--green-text)";
    statusEl.textContent = `✅ Đã đăng nhập "${rawName}" (Lưu trên trình duyệt này).`;
    refreshAllUI();
    loadLeaderboard();
  }
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem("cpp_arena_user");
  state = JSON.parse(localStorage.getItem("cpp_arena_data_guest")) || {
    streak: 0,
    solvedProblems: []
  };
  document.getElementById("auth-status").textContent = "Đã đăng xuất về chế độ Khách.";
  refreshAllUI();
}

async function loadLeaderboard() {
  const lbEl = document.getElementById("leaderboard-list");
  const totalProbs = getTotalProblemsCount();

  if (FIREBASE_DB_URL.trim() === "") {
    lbEl.innerHTML = `<p class="muted-text">Chưa gắn link Firebase nên chưa thể xếp hạng online giữa nhiều máy.<br/>Hiện tại bạn đã giải <b>${(state.solvedProblems || []).length}/${totalProbs} bài</b>.</p>`;
    return;
  }

  lbEl.innerHTML = `<p class="muted-text">⏳ Đang tải bảng xếp hạng...</p>`;
  const cleanUrl = FIREBASE_DB_URL.replace(/\/$/, "");
  try {
    const res = await fetch(`${cleanUrl}/users.json`);
    const usersObj = await res.json();
    if (!usersObj) {
      lbEl.innerHTML = `<p class="muted-text">Chưa có thành viên nào ghi danh.</p>`;
      return;
    }

    const list = Object.values(usersObj).sort(
      (a, b) => (b.solvedProblems?.length || 0) - (a.solvedProblems?.length || 0)
    );
    lbEl.innerHTML = "";
    list.forEach((u, index) => {
      const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`;
      const solvedCount = u.solvedProblems ? u.solvedProblems.length : 0;
      const isMe = currentUser && sanitizeKey(u.username) === currentUser.safeKey;

      const row = document.createElement("div");
      row.className = `lb-row ${isMe ? "me" : ""}`;
      row.innerHTML = `
        <span><strong>${medal} ${u.username}</strong></span>
        <span style="color:var(--green-text);font-weight:700">${solvedCount}/${totalProbs} bài</span>
      `;
      lbEl.appendChild(row);
    });
  } catch (e) {
    lbEl.innerHTML = `<p class="muted-text" style="color:var(--red-text)">Lỗi tải bảng xếp hạng.</p>`;
  }
}

// =========================================================================
// TRÌNH SOẠN THẢO CODEMIRROR (Bài tập & Phòng Code Tự Do)
// =========================================================================
const cmEditor = CodeMirror.fromTextArea(document.getElementById("code-editor"), {
  mode: "text/x-c++src",
  theme: "dracula",
  lineNumbers: true,
  autoCloseBrackets: true,
  indentUnit: 4,
  tabSize: 4
});

const DEFAULT_SANDBOX_CODE = `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    // Viết code C++ tự do của bạn tại đây!
    string name;
    if (getline(cin, name) && !name.empty()) {
        cout << "Xin chao, " << name << "!" << endl;
    } else {
        cout << "Hello C++ Sandbox!" << endl;
    }
    return 0;
}`;

const sandboxEditor = CodeMirror.fromTextArea(document.getElementById("sandbox-editor"), {
  mode: "text/x-c++src",
  theme: "dracula",
  lineNumbers: true,
  autoCloseBrackets: true,
  indentUnit: 4,
  tabSize: 4
});
sandboxEditor.setValue(localStorage.getItem("cpp_sandbox_code") || DEFAULT_SANDBOX_CODE);

// DOM Elements
let currentTopicIndex = 0;
let currentProblemIndex = 0;

const roadmapList = document.getElementById("roadmap-list");
const streakBadgeEl = document.getElementById("streak-badge");
const streakCountEl = document.getElementById("streak-count");
const solvedTotalCountEl = document.getElementById("solved-total-count");
const problemTotalCountEl = document.getElementById("problem-total-count");
const hudUsernameEl = document.getElementById("hud-username");

const curriculumContainer = document.getElementById("curriculum-container");
const sandboxContainer = document.getElementById("sandbox-container");
const openSandboxBtn = document.getElementById("open-sandbox-btn");

const topicTagEl = document.getElementById("current-topic-tag");
