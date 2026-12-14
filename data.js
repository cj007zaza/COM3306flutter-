const LESSONS = [
  {
    id: "intro-flutter",
    badge: "บทที่ 1",
    title: "รู้จักภาษา Dart, Flutter และการติดตั้ง",
    summary: "พื้นฐานสำหรับข้อสอบตอนที่ 1 (บรรยาย): จุดเด่นของ Dart, Flutter และขั้นตอน Setup",
    relatedExerciseId: "ex01",
    sections: [
      {
        heading: "1. ภาษา Dart คืออะไร และมีจุดเด่นอย่างไร?",
        body: `
          <p><strong>Dart</strong> เป็นภาษาโปรแกรมเชิงวัตถุ (Object-Oriented) ที่พัฒนาโดย Google เพื่อใช้สร้างส่วนติดต่อผู้ใช้ (UI) เป็นหลัก และเป็นภาษาหลักของ <strong>Flutter</strong></p>
          <ul>
            <li><strong>Optimized for UI:</strong> ออกแบบมาให้เหมาะกับการสร้างหน้าจอและ UI</li>
            <li><strong>Productive development:</strong> พัฒนาและแก้ไขโค้ดได้รวดเร็ว</li>
            <li><strong>Fast on all platforms:</strong> ทำงานเร็วบนทุกแพลตฟอร์ม</li>
            <li><strong>OO Programming:</strong> รองรับแนวคิดการเขียนโปรแกรมเชิงวัตถุ</li>
          </ul>
        `
      },
      {
        heading: "2. Flutter และขั้นตอนการติดตั้งบน Windows",
        body: `
          <p><strong>Flutter</strong> คือ Framework สำหรับพัฒนาแอปข้ามแพลตฟอร์ม (Android, iOS, Web, Desktop) จากโค้ดชุดเดียวโดยใช้ภาษา Dart</p>
          <ul>
            <li>ติดตั้งโปรแกรมที่จำเป็นล่วงหน้า เช่น <strong>Git</strong> และ <strong>VS Code</strong></li>
            <li>ดาวน์โหลด Flutter SDK (ไฟล์ <code>.zip</code>) จากเว็บไซต์ Flutter แล้วแตกไฟล์ไว้ในเครื่อง (เช่น <code>D:\\flutter</code>)</li>
            <li>ตั้งค่า System Environment Variable (<code>Path</code>) ชี้ไปที่โฟลเดอร์ <code>flutter\\bin</code></li>
            <li>ติดตั้ง Extension <strong>Flutter</strong> ใน VS Code (จะได้ Dart plugin มาด้วยอัตโนมัติ)</li>
            <li>ตรวจสอบด้วย Command Prompt โดยพิมพ์คำสั่ง <code>flutter --version</code></li>
          </ul>
          <div class="callout">ถ้าต้องการลองรัน Dart ออนไลน์โดยไม่ต้องติดตั้งโปรแกรม สามารถใช้ <strong>DartPad</strong> (<code>https://dartpad.dev</code>)</div>
        `
      },
      {
        heading: "3. Comments และกฎการตั้งชื่อตัวแปร",
        body: `
          <ul>
            <li><strong>Comments 3 แบบ:</strong> <code>//</code> (1 บรรทัด), <code>/* ... */</code> (หลายบรรทัด), <code>///</code> (Documentation)</li>
            <li><strong>กฎตั้งชื่อตัวแปร (Identifier):</strong> ห้ามใช้ Keyword, ห้ามขึ้นต้นด้วยตัวเลข, ห้ามเว้นวรรค, ใช้อักขระพิเศษได้เฉพาะ <code>_</code> และ <code>$</code></li>
          </ul>
        `,
        code: `void main() {
  // Single line comment
  /* Multiline
     comment */
  /// Documentation comment
  String studentName = "Somchai";
  print("สวัสดี $studentName");
}`
      }
    ]
  },
  {
    id: "variables-types",
    badge: "บทที่ 2",
    title: "ชนิดข้อมูล ตัวแปร และค่าคงที่",
    summary: "เจาะลึก Data Types, var vs dynamic, final vs const และ String Interpolation",
    relatedExerciseId: "ex01",
    sections: [
      {
        heading: "1. ชนิดข้อมูลพื้นฐาน (Data Types)",
        body: `
          <table class="compare-table">
            <thead>
              <tr><th>Keyword</th><th>คำอธิบาย</th><th>ตัวอย่าง</th></tr>
            </thead>
            <tbody>
              <tr><td><code>int</code>, <code>double</code>, <code>num</code></td><td>ตัวเลขจำนวนเต็ม / ทศนิยม / ทั้งสองแบบ</td><td><code>int a = 10;</code> <code>double b = 2.5;</code></td></tr>
              <tr><td><code>String</code></td><td>ข้อความ (ใช้ <code>'...'</code> หรือ <code>"..."</code>)</td><td><code>String s = 'CMRU';</code></td></tr>
              <tr><td><code>bool</code></td><td>ค่าความจริง <code>true</code> หรือ <code>false</code></td><td><code>bool ok = true;</code></td></tr>
              <tr><td><code>List</code></td><td>ชุดข้อมูลแบบมีลำดับ (Index เริ่มที่ 0)</td><td><code>List&lt;int&gt; nums = [10, 20];</code></td></tr>
              <tr><td><code>Map</code></td><td>ชุดข้อมูลแบบ Key-Value</td><td><code>Map m = {'one': 'apple'};</code></td></tr>
            </tbody>
          </table>
        `
      },
      {
        heading: "2. เปรียบเทียบ var vs dynamic และ final vs const (ออกสอบบ่อย)",
        body: `
          <table class="compare-table">
            <thead>
              <tr><th>คู่เปรียบเทียบ</th><th>ความแตกต่างสำคัญ</th></tr>
            </thead>
            <tbody>
              <tr><td><code>var</code> vs <code>dynamic</code></td><td><code>var</code> พอได้ค่าแรกแล้วจะล็อกชนิดข้อมูล เปลี่ยนชนิดทีหลังไม่ได้ / <code>dynamic</code> เปลี่ยนชนิดข้อมูลได้ตลอด</td></tr>
              <tr><td><code>final</code> vs <code>const</code></td><td>แก้ค่าซ้ำไม่ได้ทั้งคู่ แต่ <code>final</code> คำนวณจากตัวแปรอื่นตอนรัน (Run-time) ได้ ส่วน <code>const</code> ต้องเป็นค่าคงที่ตายตัวตั้งแต่ตอนเขียนโค้ด (Compile-time)</td></tr>
            </tbody>
          </table>
        `,
        code: `void main() {
  int x = 10;
  final f = x + 20;   // ได้! คำนวณตอนรันได้
  const c = 10 + 20;  // ได้! ค่าคงที่ตายตัว
  // const bad = x + 20; // Error!

  var v = 5;          // ถูกล็อกเป็น int
  dynamic d = 5;      // เปลี่ยนชนิดได้
  d = "Hello";        // ผ่าน!

  print("f = $f, sum = \${x + c}, d = $d");
}`
      }
    ]
  },
  {
    id: "operators-io",
    badge: "บทที่ 3",
    title: "ตัวดำเนินการ และการรับ-แสดงผล (I/O)",
    summary: "แยกให้ออกระหว่าง /, ~/, %, ??, ??=, is และคำสั่งรับค่าจากคีย์บอร์ด dart:io",
    relatedExerciseId: "ex03",
    sections: [
      {
        heading: "1. ตัวดำเนินการที่ต้องแม่นเวลาไล่โค้ด",
        body: `
          <ul>
            <li><code>/</code> หารปกติ ได้ผลลัพธ์เป็นทศนิยม (<code>double</code>) เสมอ เช่น <code>17 / 5 = 3.4</code></li>
            <li><code>~/</code> หารปัดเศษทิ้ง เอาเฉพาะจำนวนเต็ม (<code>int</code>) เช่น <code>17 ~/ 5 = 3</code></li>
            <li><code>%</code> หารเอาเศษ (Modulus) เช่น <code>17 % 5 = 2</code></li>
            <li><code>is</code> / <code>is!</code> เช็กชนิดข้อมูล เช่น <code>a is int</code> ได้ <code>true</code></li>
            <li><code>??=</code> กำหนดค่าให้เฉพาะเมื่อตัวแปรยังเป็น <code>null</code> เท่านั้น</li>
            <li><code>&amp;&amp;</code> (AND), <code>||</code> (OR), <code>!</code> (NOT)</li>
          </ul>
          <div class="callout warn"><strong>หมายเหตุจากสไลด์เรียน:</strong> ในตารางสไลด์หน้า 22 มีพิมพ์คำว่า <code>=??!</code> แต่ไวยากรณ์จริงในภาษา Dart ที่ใช้รันได้คือ <code>??=</code> (เช่น <code>d ??= a + b;</code>)</div>
        `,
        code: `void main() {
  int a = 17, b = 5;
  print(a / b);   // 3.4
  print(a ~/ b);  // 3
  print(a % b);   // 2

  int? score;
  score ??= 50;   // ได้ 50 เพราะเดิมเป็น null
  score ??= 100;  // ยังเป็น 50 เพราะไม่ null แล้ว
  print(score);   // 50
}`
      },
      {
        heading: "2. การรับ-แสดงผลด้วย dart:io (ห้ามลืมเวลาเขียนลงกระดาษ)",
        body: `
          <ul>
            <li>ต้องเขียน <code>import 'dart:io';</code> ไว้บรรทัดบนสุด</li>
            <li><code>stdout.write(...)</code> แสดงข้อความโดย <strong>ไม่ขึ้นบรรทัดใหม่</strong> ส่วน <code>print(...)</code> ขึ้นบรรทัดใหม่</li>
            <li><code>stdin.readLineSync()!</code> รับค่าเป็น <code>String</code> เสมอ ถ้าจะคำนวณต้องแปลงด้วย <code>int.parse(...)</code> หรือ <code>double.parse(...)</code></li>
          </ul>
        `,
        code: `import 'dart:io';

void main() {
  stdout.write("Enter N: ");
  int n = int.parse(stdin.readLineSync()!);
  print("ค่าที่รับ + 1 = \${n + 1}");
}`
      }
    ]
  },
  {
    id: "control-flow",
    badge: "บทที่ 4",
    title: "เงื่อนไข (if, switch) และการวนลูป (Loops)",
    summary: "จับทาง while vs do...while, break vs continue, for...in และ Nested for",
    relatedExerciseId: "ex06",
    sections: [
      {
        heading: "1. การตัดสินใจ: if...else และ switch...case",
        body: `
          <ul>
            <li><code>if / else if / else</code> ใช้ตรวจเงื่อนไขทั่วไปหรือช่วงค่า (เช่น ตัดเกรด) และซ้อนกันได้ (Nested if)</li>
            <li><code>switch...case</code> ใช้เทียบค่าตรงๆ (เช่น เมนู 1, 2, 3) <strong>ต้องมี <code>break;</code></strong> ท้ายแต่ละเคส และมี <code>default:</code> รองรับกรณีไม่ตรงเลย</li>
          </ul>
        `
      },
      {
        heading: "2. เปรียบเทียบ Loop ทั้ง 4 แบบ + break / continue",
        body: `
          <ul>
            <li><code>while</code>: ตรวจเงื่อนไข<strong>ก่อน</strong>ทำ (ถ้าเท็จตั้งแต่แรก = ทำ 0 รอบ)</li>
            <li><code>do...while</code>: ทำ<strong>ก่อน</strong>แล้วค่อยตรวจ (ถึงเท็จตั้งแต่แรก ก็ทำอย่างน้อย <strong>1 รอบ</strong>)</li>
            <li><code>for (init; cond; step)</code>: เหมาะเมื่อรู้จำนวนรอบชัดเจน และซ้อนกันได้ (Nested for)</li>
            <li><code>for (var item in list)</code>: วนดึงสมาชิกใน List ทีละตัว</li>
            <li><code>continue</code> = ข้ามรอบปัจจุบันไปรอบถัดไป / <code>break</code> = ออกจากลูปทันที</li>
          </ul>
        `,
        code: `void main() {
  int c = 10;
  while (c < 5) { print("while"); }         // ไม่พิมพ์
  do { print("do-while: $c"); } while (c < 5); // พิมพ์ 1 รอบ

  for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) continue; // ข้ามเลขคู่
    print("i = $i");          // พิมพ์ 1, 3, 5, 7
    if (i == 7) break;        // หยุดเมื่อเจอ 7
  }
}`
      }
    ]
  },
  {
    id: "functions",
    badge: "บทที่ 5",
    title: "ฟังก์ชัน (Functions) ทุกรูปแบบ",
    summary: "ข้อดีของฟังก์ชัน, Arrow (=>), Optional [] vs {}, และ First-Class Function",
    relatedExerciseId: "ex10",
    sections: [
      {
        heading: "1. รูปแบบฟังก์ชันพื้นฐานและ Arrow Function",
        body: `
          <ul>
            <li><strong>ไม่มี return:</strong> ใช้ชนิดคืนค่า <code>void</code></li>
            <li><strong>มี return:</strong> ระบุชนิดข้อมูลที่คืน เช่น <code>int</code>, <code>double</code>, <code>String</code> แล้วจบด้วยคำสั่ง <code>return ...;</code></li>
            <li><strong>Arrow Function (<code>=&gt;</code>):</strong> ใช้เมื่อในฟังก์ชันมีนิพจน์เดียว สามารถตัด <code>{}</code> และคำว่า <code>return</code> ออกได้</li>
          </ul>
        `,
        code: `int sum(int a, int b) => a + b; // Arrow Function`
      },
      {
        heading: "2. Optional Parameters: [ ] กับ { } และ First-Class Function",
        body: `
          <ul>
            <li><strong>Positional <code>[ ]</code>:</strong> ใส่หรือไม่ใส่ก็ได้ตามลำดับ มักกำหนดค่าเริ่มต้น เช่น <code>int pow(int x, [int y = 2])</code></li>
            <li><strong>Named <code>{ }</code>:</strong> เวลาเรียกต้องระบุชื่อพารามิเตอร์ สลับลำดับได้ เช่น <code>show("Ann", age: 20)</code></li>
            <li><strong>First-Class Function:</strong> เก็บชื่อฟังก์ชันไว้ในตัวแปร (ไม่ใส่วงเล็บ) แล้วค่อยเรียกทีหลัง เช่น <code>var fn = getPrice; print(fn());</code></li>
          </ul>
        `,
        code: `int pow(int x, [int y = 2]) => y == 2 ? x * x : x * x * x;

void show(String name, {int? age, String role = "Student"}) {
  print("$name ($age) - $role");
}

void main() {
  print(pow(5));                     // 25 (ใช้ค่าเริ่มต้น y = 2)
  show("Bob", role: "Admin", age: 21);
}`
      }
    ]
  }
];

const EXERCISES = [
  {
    id: "ex01",
    number: 1,
    topic: "ตัวแปร & ค่าคงที่",
    title: "แยกให้ออกระหว่าง final กับ const",
    description: "จงลากบล็อกโค้ดมาเรียงในพื้นที่เขียนโค้ดให้โปรแกรมทำงานได้ถูกต้องโดยไม่ Error (ระวังบล็อกหลอก!)",
    expectedOutput: "x = 10\nf = 30\nc = 50",
    hint: "จำไว้ว่า const ต้องใช้ค่าคงที่ตายตัวตั้งแต่ตอนเขียนโค้ด (เช่น 20 + 30) แต่ final สามารถนำตัวแปร x มาบวกเพิ่มได้!",
    explanation: "final f = x + 20; ใช้งานได้เพราะ final ยอมรับค่าที่คำนวณตอนรันโปรแกรม ส่วน const bad = x + 20; จะ Error เพราะ x เป็นตัวแปรทั่วไป ไม่ใช่ค่าคงที่ระดับ Compile-time",
    blocks: [
      { id: "b1", code: "void main() {", indent: 0 },
      { id: "b2", code: "int x = 10;", indent: 1 },
      { id: "b3", code: "final int f = x + 20;", indent: 1 },
      { id: "b4", code: "const int c = 20 + 30;", indent: 1 },
      { id: "b5", code: "print('x = $x\\nf = $f\\nc = $c');", indent: 1 },
      { id: "b6", code: "}", indent: 0 },
      { id: "d1", code: "const int f = x + 20;", indent: 1, isDistractor: true }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6"],
      ["b1", "b2", "b4", "b3", "b5", "b6"],
      ["b1", "b4", "b2", "b3", "b5", "b6"]
    ]
  },
  {
    id: "ex02",
    number: 2,
    topic: "Operators & ??=",
    title: "เข้าใจตัวดำเนินการหาร ~/ และ ??=",
    description: "เรียงบล็อกโค้ดเพื่อคำนวณหารเอาจำนวนเต็มของ 17 กับ 5 และกำหนดค่าเริ่มต้นให้ตัวแปร score เมื่อยังเป็น null",
    expectedOutput: "div = 3\nscore = 50",
    hint: "ตัวแปร score ต้องประกาศแบบ nullable (int?) ก่อน แล้วค่อยใช้ ??= กำหนดค่า 50 จากนั้น ??= 100 จะไม่เปลี่ยนค่าเดิม",
    explanation: "เครื่องหมาย ~/ เป็นการหารตัดเศษ (17 ~/ 5 = 3) และ ??= จะกำหนดค่าให้เฉพาะตอนที่ตัวแปรยังมีค่าเป็น null เท่านั้น พอ score มีค่า 50 แล้ว บรรทัด score ??= 100; จึงไม่ทำงานทับ",
    blocks: [
      { id: "b1", code: "void main() {", indent: 0 },
      { id: "b2", code: "int div = 17 ~/ 5;", indent: 1 },
      { id: "b3", code: "int? score;", indent: 1 },
      { id: "b4", code: "score ??= 50;", indent: 1 },
      { id: "b5", code: "score ??= 100;", indent: 1 },
      { id: "b6", code: "print('div = $div\\nscore = $score');", indent: 1 },
      { id: "b7", code: "}", indent: 0 },
      { id: "d1", code: "int div = 17 / 5;", indent: 1, isDistractor: true }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
      ["b1", "b3", "b4", "b5", "b2", "b6", "b7"],
      ["b1", "b3", "b2", "b4", "b5", "b6", "b7"],
      ["b1", "b3", "b4", "b2", "b5", "b6", "b7"]
    ]
  },
  {
    id: "ex03",
    number: 3,
    topic: "Input / Output",
    title: "รับค่าจำนวนเต็มจากคีย์บอร์ด (dart:io)",
    description: "เรียงโค้ดรับค่าตัวเลขจำนวนเต็ม n จากคีย์บอร์ด แล้วแสดงผล n * 2 (อย่าลืม import และแปลงเป็น int!)",
    expectedOutput: "Enter N: 5\nResult = 10",
    hint: "ต้องวาง import 'dart:io'; ไว้นอก main() ด้านบนสุด และแปลง String จาก stdin.readLineSync()! ด้วย int.parse(...)",
    explanation: "การใช้ stdin/stdout ต้อง import 'dart:io'; ด้านบนสุดเสมอ และเนื่องจาก stdin.readLineSync()! คืนค่าเป็น String จึงต้องแปลงด้วย int.parse() ก่อนนำไปคูณ 2",
    blocks: [
      { id: "b1", code: "import 'dart:io';", indent: 0 },
      { id: "b2", code: "void main() {", indent: 0 },
      { id: "b3", code: "stdout.write('Enter N: ');", indent: 1 },
      { id: "b4", code: "int n = int.parse(stdin.readLineSync()!);", indent: 1 },
      { id: "b5", code: "print('Result = \${n * 2}');", indent: 1 },
      { id: "b6", code: "}", indent: 0 },
      { id: "d1", code: "int n = stdin.readLineSync()!;", indent: 1, isDistractor: true }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6"]
    ]
  },
  {
    id: "ex04",
    number: 4,
    topic: "Decision-Making (if/else)",
    title: "เรียงลำดับเงื่อนไขตัดเกรด",
    description: "ประกอบโครงสร้าง if...else if...else สำหรับ score = 75 ให้ได้เกรด B อย่างถูกต้อง",
    expectedOutput: "Grade B",
    hint: "เงื่อนไขต้องเรียงจากช่วงคะแนนสูงลงต่ำ (>= 80 ก่อน แล้วค่อย >= 70) เพื่อไม่ให้คะแนน 85 ตกไปเข้า >= 70 ก่อน",
    explanation: "if...else if จะตรวจสอบจากบนลงล่างและหยุดทันทีเมื่อเจอเงื่อนไขแรกที่เป็นจริง ดังนั้นต้องเช็ก >= 80 ก่อน >= 70 เสมอ",
    blocks: [
      { id: "b1", code: "void main() {", indent: 0 },
      { id: "b2", code: "int score = 75;", indent: 1 },
      { id: "b3", code: "if (score >= 80) {", indent: 1 },
      { id: "b4", code: "print('Grade A');", indent: 2 },
      { id: "b5", code: "} else if (score >= 70) {", indent: 1 },
      { id: "b6", code: "print('Grade B');", indent: 2 },
      { id: "b7", code: "} else {", indent: 1 },
      { id: "b8", code: "print('Below B');", indent: 2 },
      { id: "b9", code: "}", indent: 1 },
      { id: "b10", code: "}", indent: 0 }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10"]
    ]
  },
  {
    id: "ex05",
    number: 5,
    topic: "Switch...Case",
    title: "เลือกเมนูด้วย switch...case",
    description: "ลากบล็อกมาประกอบ switch...case เพื่อแสดงเมนูเครื่องดื่มเมื่อ choice = 2 (ระวังปีกกาและ default)",
    expectedOutput: "Coke",
    hint: "switch(choice) { ต้องอยู่ก่อน case 1: และ case 2: ส่วน default: อยู่ท้ายสุดก่อนปิดปีกกาของ switch",
    explanation: "ใน switch...case ทุก case ต้องมี break; ปิดท้าย (ใน Dart) และใช้ default: สำหรับกรณีที่ไม่ตรงกับ case ใดเลย",
    blocks: [
      { id: "b1", code: "void main() {", indent: 0 },
      { id: "b2", code: "int choice = 2;", indent: 1 },
      { id: "b3", code: "switch (choice) {", indent: 1 },
      { id: "b4", code: "case 1: print('Pepsi'); break;", indent: 2 },
      { id: "b5", code: "case 2: print('Coke'); break;", indent: 2 },
      { id: "b6", code: "default: print('Water');", indent: 2 },
      { id: "b7", code: "}", indent: 1 },
      { id: "b8", code: "}", indent: 0 }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"],
      ["b1", "b2", "b3", "b5", "b4", "b6", "b7", "b8"]
    ]
  },
  {
    id: "ex06",
    number: 6,
    topic: "Loop Control (break/continue)",
    title: "ข้ามเลขคู่และหยุดที่เลข 5",
    description: "เรียงบล็อกโค้ดวนลูป 1 ถึง 10 โดยข้ามเลขคู่ (continue) และหยุดลูปเมื่อพิมพ์เลข 5 เสร็จ (break)",
    expectedOutput: "i = 1\ni = 3\ni = 5",
    hint: "ลำดับภายใน for สำคัญมาก: เช็กเลขคู่เพื่อ continue ก่อน -> print(i) -> แล้วค่อยเช็ก i == 5 เพื่อ break",
    explanation: "ถ้าเอา if (i == 5) break; ไปวางไว้ก่อน print ก็จะไม่พิมพ์เลข 5 ออกมา ส่วน continue ต้องอยู่ก่อน print เพื่อข้ามเลขคู่ไม่ให้ถูกพิมพ์",
    blocks: [
      { id: "b1", code: "void main() {", indent: 0 },
      { id: "b2", code: "for (int i = 1; i <= 10; i++) {", indent: 1 },
      { id: "b3", code: "if (i % 2 == 0) continue;", indent: 2 },
      { id: "b4", code: "print('i = $i');", indent: 2 },
      { id: "b5", code: "if (i == 5) break;", indent: 2 },
      { id: "b6", code: "}", indent: 1 },
      { id: "b7", code: "}", indent: 0 }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6", "b7"]
    ]
  },
  {
    id: "ex07",
    number: 7,
    topic: "do...while",
    title: "เข้าใจ do...while ที่ทำงานอย่างน้อย 1 รอบ",
    description: "ประกอบโค้ด do...while เมื่อเริ่มต้น c = 10 แต่เงื่อนไขคือ c < 5 เพื่อดูผลลัพธ์ 1 รอบ",
    expectedOutput: "Round 10",
    hint: "do { ... } while (เงื่อนไข); — คำว่า do { อยู่บน แล้วตามด้วยคำสั่งด้านใน ปิดด้วย } while (c < 5);",
    explanation: "do...while จะรันคำสั่งในบล็อก do ก่อน 1 ครั้ง (พิมพ์ Round 10 และเพิ่ม c เป็น 11) จากนั้นจึงเช็กเงื่อนไข c < 5 ซึ่งได้ false จึงจบลูป",
    blocks: [
      { id: "b1", code: "void main() {", indent: 0 },
      { id: "b2", code: "int c = 10;", indent: 1 },
      { id: "b3", code: "do {", indent: 1 },
      { id: "b4", code: "print('Round $c');", indent: 2 },
      { id: "b5", code: "c++;", indent: 2 },
      { id: "b6", code: "} while (c < 5);", indent: 1 },
      { id: "b7", code: "}", indent: 0 },
      { id: "d1", code: "while (c < 5) {", indent: 1, isDistractor: true }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6", "b7"]
    ]
  },
  {
    id: "ex08",
    number: 8,
    topic: "Nested for Loop",
    title: "ลูปซ้อนลูปสร้างแม่สูตรคูณ",
    description: "เรียงบล็อกโค้ดแสดงแม่สูตรคูณ แม่ 2 และ แม่ 3 (คูณ 1 ถึง 2) ให้จัดเป็นแถวละแม่",
    expectedOutput: "2x1=2\t2x2=4\n3x1=3\t3x2=6",
    hint: "ลูปนอก (m) สร้าง String row = ''; ไว้ข้างใน แล้วให้ลูปใน (i) ต่อข้อความใส่ row พอจบลูปในค่อย print(row);",
    explanation: "ต้องรีเซ็ต String row = ''; ทุกรอบของลูปนอก และวาง print(row); ไว้นอกลูปใน (แต่ยังอยู่ในลูปนอก) เพื่อให้พิมพ์ทีละ 1 แถวต่อแม่สูตรคูณ",
    blocks: [
      { id: "b1", code: "void main() {", indent: 0 },
      { id: "b2", code: "for (int m = 2; m <= 3; m++) {", indent: 1 },
      { id: "b3", code: "String row = '';", indent: 2 },
      { id: "b4", code: "for (int i = 1; i <= 2; i++) {", indent: 2 },
      { id: "b5", code: "row += '\${m}x$i=\${m * i}\\t';", indent: 3 },
      { id: "b6", code: "}", indent: 2 },
      { id: "b7", code: "print(row);", indent: 2 },
      { id: "b8", code: "}", indent: 1 },
      { id: "b9", code: "}", indent: 0 }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9"]
    ]
  },
  {
    id: "ex09",
    number: 9,
    topic: "List & for...in",
    title: "จัดการ List และหาผลรวมด้วย for...in",
    description: "เพิ่มเลข 30 ลงใน List, ใช้ for...in หาผลรวม แล้วพิมพ์ค่าเฉลี่ยออกมา",
    expectedOutput: "sum = 60\navg = 20.0",
    hint: "ประกาศ List และตัวแปร sum = 0 ก่อน จากนั้นใช้ nums.add(30); แล้วค่อยวน for (int n in nums)",
    explanation: "nums.add(30) ทำให้ลิสต์เป็น [10, 20, 30] จากนั้น for...in จะดึงค่า 10, 20, 30 มาบวกเข้า sum ได้ 60 และ 60 / 3 ได้ 20.0",
    blocks: [
      { id: "b1", code: "void main() {", indent: 0 },
      { id: "b2", code: "List<int> nums = [10, 20];", indent: 1 },
      { id: "b3", code: "nums.add(30);", indent: 1 },
      { id: "b4", code: "int sum = 0;", indent: 1 },
      { id: "b5", code: "for (int n in nums) {", indent: 1 },
      { id: "b6", code: "sum += n;", indent: 2 },
      { id: "b7", code: "}", indent: 1 },
      { id: "b8", code: "print('sum = $sum\\navg = \${sum / nums.length}');", indent: 1 },
      { id: "b9", code: "}", indent: 0 }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9"],
      ["b1", "b2", "b4", "b3", "b5", "b6", "b7", "b8", "b9"]
    ]
  },
  {
    id: "ex10",
    number: 10,
    topic: "Functions (Arrow & Optional)",
    title: "ฟังก์ชัน Arrow และ Optional Positional [ ]",
    description: "ประกอบโปรแกรมที่มี Arrow Function (=>) และ Optional Parameter [int y = 2] แล้วเรียกใช้งานใน main()",
    expectedOutput: "mul = 12\npow = 9",
    hint: "นิยามฟังก์ชัน mul และ pow ไว้นอก main() (ด้านบน) แล้วค่อยเขียน void main() { ... } เรียกใช้ด้านล่าง",
    explanation: "mul(3, 4) ใช้ Arrow Function => คืนค่า 12 ส่วน pow(3) ไม่ได้ส่งค่า y จึงใช้ค่าเริ่มต้น y = 2 ได้ผลเป็น 3 * 3 = 9",
    blocks: [
      { id: "b1", code: "int mul(int a, int b) => a * b;", indent: 0 },
      { id: "b2", code: "int pow(int x, [int y = 2]) {", indent: 0 },
      { id: "b3", code: "return y == 2 ? x * x : x;", indent: 1 },
      { id: "b4", code: "}", indent: 0 },
      { id: "b5", code: "void main() {", indent: 0 },
      { id: "b6", code: "print('mul = \${mul(3, 4)}');", indent: 1 },
      { id: "b7", code: "print('pow = \${pow(3)}');", indent: 1 },
      { id: "b8", code: "}", indent: 0 },
      { id: "d1", code: "int pow(int x, {int y = 2}) {", indent: 0, isDistractor: true }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"],
      ["b2", "b3", "b4", "b1", "b5", "b6", "b7", "b8"]
    ]
  },
  {
    id: "ex11",
    number: 11,
    topic: "โจทย์สอบปฏิบัติ (shop.dart)",
    title: "ร้านค้าซื้อ 4 ชิ้น แถมชิ้นที่ถูกที่สุด",
    description: "จากโจทย์สอบปฏิบัติจริง: รับรหัสสินค้าและราคา 4 รอบ คำนวณราคารวม หาชิ้นที่ราคาถูกที่สุดเป็นของแถม/ส่วนลด แล้วแสดงราคาสุทธิ",
    expectedOutput: "ราคารวม : 70\nได้รับสินค้า : z ฟรี \nได้ส่วนลด : 10 บาท\nราคาที่หักส่วนลด : 60",
    hint: "ระวังเงื่อนไขหาของถูกสุด! รอบแรก (i == 1) ต้องเก็บราคาแรกไว้ก่อน (i == 1 || price < discountprice) เพราะ discountprice เริ่มที่ 0",
    explanation: "จุดสำคัญคือ if (i == 1 || price < discountprice) เพราะถ้าไม่เช็ก i == 1 ในรอบแรก ค่า discountprice ที่ตั้งไว้ 0 จะน้อยกว่าราคาสินค้าทุกชิ้น ทำให้หาชิ้นที่ถูกที่สุดไม่ได้",
    blocks: [
      { id: "b1", code: "import 'dart:io';", indent: 0 },
      { id: "b2", code: "main() {", indent: 0 },
      { id: "b3", code: "int sum = 0, discountprice = 0; String itemfree = '';", indent: 1 },
      { id: "b4", code: "for (int i = 1; i <= 4; i++) {", indent: 1 },
      { id: "b5", code: "stdout.write('รหัสสินค้า : '); String item = stdin.readLineSync()!;", indent: 2 },
      { id: "b6", code: "stdout.write('ราคาสินค้า : '); int price = int.parse(stdin.readLineSync()!);", indent: 2 },
      { id: "b7", code: "sum = sum + price;", indent: 2 },
      { id: "b8", code: "if (i == 1 || price < discountprice) {", indent: 2 },
      { id: "b9", code: "discountprice = price; itemfree = item;", indent: 3 },
      { id: "b10", code: "}", indent: 2 },
      { id: "b11", code: "}", indent: 1 },
      { id: "b12", code: "print('ราคารวม : $sum\\nได้รับสินค้า : $itemfree ฟรี \\nได้ส่วนลด : $discountprice บาท\\nราคาที่หักส่วนลด : \${sum - discountprice}');", indent: 1 },
      { id: "b13", code: "}", indent: 0 },
      { id: "d1", code: "if (price < discountprice) {", indent: 2, isDistractor: true }
    ],
    acceptedOrders: [
      ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10", "b11", "b12", "b13"]
    ]
  }
];

const MIDTERM_SECTIONS = [
  {
    badge: "ตอนที่ 1",
    title: "แนวข้อสอบบรรยาย (Dart / Flutter)",
    intro: "เน้นตอบสั้น กระชับ มีคีย์เวิร์ดครบ แยกเป็นข้อๆ (กดที่คำถามเพื่อดูแนวคำตอบ)",
    items: [
      {
        q: "1. ภาษา Dart คืออะไร และมีจุดเด่นอะไรบ้าง?",
        a: "Dart เป็นภาษาโปรแกรมเชิงวัตถุ (OOP) ที่พัฒนาโดย Google เพื่อใช้สร้าง UI เป็นหลัก จุดเด่น 4 ข้อ: (1) Optimized for UI (2) Productive development (3) Fast on all platforms (4) OO Programming"
      },
      {
        q: "2. ขั้นตอนการติดตั้ง Flutter บน Windows มีอะไรบ้าง?",
        a: "1) ติดตั้ง Git และ VS Code 2) ดาวน์โหลด Flutter SDK และแตกไฟล์ (เช่น D:\\flutter) 3) ตั้งค่า System Path ไปที่ flutter\\bin 4) ติดตั้ง Flutter extension ใน VS Code 5) ตรวจสอบใน CMD ด้วยคำสั่ง flutter --version"
      },
      {
        q: "3. เปรียบเทียบ var vs dynamic และ final vs const",
        a: "var ล็อกชนิดข้อมูลตามค่าแรกที่กำหนด เปลี่ยนชนิดไม่ได้ / dynamic เปลี่ยนชนิดข้อมูลได้ตลอด ส่วน final และ const แก้ค่าซ้ำไม่ได้ทั้งคู่ แต่ final คำนวณตอน Run-time จากตัวแปรอื่นได้ ขณะที่ const ต้องเป็นค่าคงที่ตั้งแต่ Compile-time"
      },
      {
        q: "4. Function คืออะไร และมีข้อดีอย่างไร?",
        a: "Function คือกลุ่มคำสั่งที่รวบรวมไว้ทำงานเฉพาะอย่าง ข้อดี: แบ่งโปรแกรมเป็นสัดส่วน (Modularity), นำกลับมาใช้ซ้ำได้ (Reusability), ทำงานเป็นทีมง่ายขึ้น และลดโค้ดที่ซ้ำซ้อน"
      }
    ]
  },
  {
    badge: "ตอนที่ 2",
    title: "เก็งโจทย์เขียนผลการทำงานของโปรแกรม (Trace Output)",
    intro: "ลองทายผลลัพธ์ในใจก่อน แล้วคลิกเปิดดูเฉลยพร้อมเหตุผล",
    items: [
      {
        q: "ข้อ A: int a = 7, b = 2; print('${a / b} | ${a ~/ b} | ${a % b}');",
        a: "ผลลัพธ์: 3.5 | 3 | 1 (เพราะ / ได้ทศนิยม, ~/ ปัดเศษทิ้งได้จำนวนเต็ม, % เอาเศษ)"
      },
      {
        q: "ข้อ B: int? x; x ??= 10; x ??= 25; print(x); (หมายเหตุ: สไลด์หน้า 22 พิมพ์เป็น =??!)",
        a: "ผลลัพธ์: 10 (ไวยากรณ์จริงใน Dart คือ ??= ใช้กำหนดค่าเฉพาะเมื่อตัวแปรยังเป็น null พอถึง x ??= 25 ตัวแปร x ไม่เป็น null แล้วจึงไม่เปลี่ยนค่า)"
      },
      {
        q: "ข้อ C: int c = 8; while (c < 5) { print('W'); } do { print('D'); } while (c < 5);",
        a: "ผลลัพธ์: D (while ไม่ทำงานเลยเพราะ 8 < 5 เป็นเท็จ แต่ do...while ทำก่อนตรวจเงื่อนไข จึงพิมพ์ D 1 รอบ)"
      },
      {
        q: "ข้อ D: void f(p, {a, b = 5}) => print('$p-$a-$b'); เรียก f(1, a: 9);",
        a: "ผลลัพธ์: 1-9-5 (p=1, a ถูกส่งแบบ named ได้ 9, b ไม่ได้ส่งจึงใช้ค่าเริ่มต้น 5)"
      }
    ]
  },
  {
    badge: "ตอนที่ 3",
    title: "เช็กลิสต์เขียนโปรแกรมลงกระดาษ (กันหักคะแนน)",
    intro: "ก่อนส่งกระดาษคำตอบ ไล่เช็ก 6 จุดนี้ให้ครบทุกครั้ง",
    items: [
      {
        q: "1. อย่าลืม import 'dart:io'; และ void main() { ... }",
        a: "ถ้าโจทย์มีการรับค่าจากคีย์บอร์ด (stdin) หรือใช้ stdout.write ต้องเขียน import 'dart:io'; ไว้บรรทัดแรกสุดเสมอ"
      },
      {
        q: "2. รับค่าตัวเลขต้องแปลงด้วย int.parse / double.parse",
        a: "ต้องเขียน int.parse(stdin.readLineSync()!) และอย่าลืมเครื่องหมาย ! หลัง readLineSync() เพื่อรองรับ Null Safety"
      },
      {
        q: "3. เซมิโคลอน (;) และปีกกา ({ }) ต้องครบคู่",
        a: "จบทุกคำสั่งด้วย ; (ยกเว้นหัวบล็อก if, for, while, switch, function) และนับจำนวน { กับ } ให้เท่ากัน"
      },
      {
        q: "4. แยก stdout.write() กับ print() ให้ถูก",
        a: "ถ้าต้องการพิมพ์ข้อความรับค่าต่อบรรทัดเดียวกันใช้ stdout.write() ถ้าต้องการขึ้นบรรทัดใหม่ใช้ print()"
      }
    ]
  }
];

const CLASS_LABS = [
  {
    id: "lab-shop",
    category: "exam",
    badge: "สอบปฏิบัติ (10/10)",
    title: "shop.dart — ร้านค้าซื้อ 4 แถมชิ้นที่ถูกที่สุด",
    description: "รับรหัสสินค้าและราคา 4 ชิ้น รวมราคาทั้งหมด หาสินค้าที่ราคาถูกที่สุดเป็นของแถม/ส่วนลด และคำนวณราคาสุทธิ",
    relatedExerciseId: "ex11",
    output: `รหัสสินค้า : z
ราคาสินค้า : 10
รหัสสินค้า : x
ราคาสินค้า : 20
รหัสสินค้า : c
ราคาสินค้า : 30
รหัสสินค้า : v
ราคาสินค้า : 10
_________________
ราคารวม : 70
ได้รับสินค้า : z ฟรี 
ได้ส่วนลด : 10 บาท
ราคาที่หักส่วนลด : 60`,
    code: `import 'dart:io';

main() {
  int sum = 0;
  String itemfree = "";
  int discountprice = 0;

  for (int i = 1; i <= 4; i++) {
    stdout.write("รหัสสินค้า : ");
    String item = stdin.readLineSync()!;

    stdout.write("ราคาสินค้า : ");
    int price = int.parse(stdin.readLineSync()!);

    sum = sum + price;

    if (i == 1 || price < discountprice) {
      discountprice = price;
      itemfree = item;
    }
  }

  print("_________________");
  print("ราคารวม : $sum");
  print("ได้รับสินค้า : $itemfree ฟรี ");
  print("ได้ส่วนลด : $discountprice บาท");
  print("ราคาที่หักส่วนลด : \${sum - discountprice}");
}`
  },
  {
    id: "lab-01",
    category: "work2",
    badge: "งานที่ 2 - ข้อ 1",
    title: "01.dart — วนรอบแสดงตัวเลข 1 ถึง N",
    description: "รับค่า N จากคีย์บอร์ด แล้วใช้ for loop แสดงค่า N = 1 ถึง N",
    output: `Enter N : 5
 N = 1
 N = 2
 N = 3
 N = 4
 N = 5`,
    code: `import 'dart:io';

main() {
  stdout.write("Enter N : ");
  int n = int.parse(stdin.readLineSync()!);
  for (int i = 1; i <= n; i++) {
    print(" N = $i");
  }
}`
  },
  {
    id: "lab-02",
    category: "work2",
    badge: "งานที่ 2 - ข้อ 2",
    title: "02.dart — วนรอบแสดงเลขคู่ 1 ถึง N",
    description: "รับค่า N แล้วใช้เงื่อนไข i % 2 == 0 เพื่อพิมพ์เฉพาะเลขคู่",
    output: `Enter N : 6
 N = 2
 N = 4
 N = 6`,
    code: `import 'dart:io';

main() {
  stdout.write("Enter N : ");
  int n = int.parse(stdin.readLineSync()!);
  for (int i = 1; i <= n; i++) {
    if (i % 2 == 0) {
      print(" N = $i");
    }
  }
}`
  },
  {
    id: "lab-03",
    category: "work2",
    badge: "งานที่ 2 - ข้อ 3",
    title: "03.dart — นับจำนวนเลขที่หาร 7 ลงตัว",
    description: "นับจำนวนตัวเลขตั้งแต่ 1 ถึง N ที่หารด้วย 7 ลงตัว (i % 7 == 0)",
    output: `Enter N : 25
 จำนวนที่หาร 7 ลงตัว = 3`,
    code: `import 'dart:io';

main() {
  stdout.write("Enter N : ");
  int count = 0;
  int n = int.parse(stdin.readLineSync()!);

  for (int i = 1; i <= n; i++) {
    if (i % 7 == 0) {
      count++;
    }
  }
  print(" จำนวนที่หาร 7 ลงตัว = $count");
}`
  },
  {
    id: "lab-04",
    category: "work2",
    badge: "งานที่ 2 - ข้อ 4",
    title: "04.dart — รับเลข 10 ค่า หา Max และ Min",
    description: "รับตัวเลขตัวแรกเป็นค่าเริ่มต้นของ maxVal และ minVal แล้ววนรับอีก 9 ครั้งเพื่อเปรียบเทียบ",
    output: `กรุณากรอกตัวเลขที่ 1: 12
... (กรอกครบ 10 ตัว)
กรุณากรอกตัวเลขที่ 10: 60
-----------------------------------------
ค่ามากที่สุด (Max): 90
ค่าน้อยที่สุด (Min): 2`,
    code: `import 'dart:io';

main() {
  stdout.write('กรุณากรอกตัวเลขที่ 1: ');
  int num1 = int.parse(stdin.readLineSync()!);
  int maxVal = num1;
  int minVal = num1;

  for (int i = 2; i <= 10; i++) {
    stdout.write('กรุณากรอกตัวเลขที่ $i: ');
    int num = int.parse(stdin.readLineSync()!);

    if (num > maxVal) maxVal = num;
    if (num < minVal) minVal = num;
  }

  print('-----------------------------------------');
  print('ค่ามากที่สุด (Max): $maxVal');
  print('ค่าน้อยที่สุด (Min): $minVal');
}`
  },
  {
    id: "lab-05",
    category: "work2",
    badge: "งานที่ 2 - ข้อ 5",
    title: "05.dart — รับเลข 10 ค่า เรียงจากมากไปน้อย",
    description: "เก็บตัวเลข 10 ค่าลงใน List<int> แล้วใช้ .sort() ร่วมกับ .reversed และ .join(', ')",
    output: `กรุณากรอกตัวเลขที่ 1: 10
... (กรอกครบ 10 ตัว)
กรุณากรอกตัวเลขที่ 10: 15
-----------------------------------------
เรียงจากมากไปน้อย: 90, 80, 70, 60, 50, 40, 30, 20, 15, 10`,
    code: `import 'dart:io';

main() {
  List<int> numbers = [];

  for (int i = 1; i <= 10; i++) {
    stdout.write('กรุณากรอกตัวเลขที่ $i: ');
    numbers.add(int.parse(stdin.readLineSync()!));
  }
  numbers.sort();
  var result = numbers.reversed;

  print('-----------------------------------------');
  print('เรียงจากมากไปน้อย: \${result.join(', ')}');
}`
  },
  {
    id: "lab-week01",
    category: "class",
    badge: "ตัวอย่างในห้อง",
    title: "Week01.dart — final, const, List, Map, Data Types",
    description: "ตัวอย่างพื้นฐานตัวแปร ค่าคงที่ final vs const และโครงสร้าง List/Map",
    output: `x = 100
y = 200
a = 110
b = 20`,
    code: `main() {
  final int x = 100;
  print("x = $x");
  const int y = 200;
  print("y = $y");
  final int a = x + 10;
  print("a = $a");
  const b = 10 + 10;
  print("b = $b");
}`
  },
  {
    id: "lab-week02",
    category: "class",
    badge: "ตัวอย่างในห้อง",
    title: "Week02.dart — Operators, ??=, is, /, ~/, %",
    description: "ทดลองใช้ตัวดำเนินการ Null-aware ??=, ตรรกะ, Type test และหารแบบต่างๆ",
    output: `num1 = 100 , num3 = 99
true AND true :: true
0 <= 9 <= 10 : true
num1 is String : false
num1 < num2 : false
100 / 9 = 11.11111111111111
100 % 9 = 1
100 ~/ 9 = 11`,
    code: `main() {
  int num1 = 30, num2 = 9;
  num1 = 100;
  var num3;
  num3 ??= 99;
  print("num1 = $num1 , num3 = $num3");

  print("true AND true :: \${true && true}");
  print("0 <= $num2 <= 10 : \${0 <= num2 && num2 <= 10}");
  print("num1 is String : \${num1 is String}");
  print("num1 < num2 : \${num1 < num2}");
  print("$num1 / $num2 = \${num1 / num2}");
  print("$num1 % $num2 = \${num1 % num2}");
  print("$num1 ~/ $num2 = \${num1 ~/ num2}");
}`
  },
  {
    id: "lab-week02-if",
    category: "class",
    badge: "ตัวอย่างในห้อง",
    title: "Week02_if.dart — Loops, switch...case และ if...else",
    description: "รวมตัวอย่าง for...in, for, while, do...while, switch...case และ if...else if...else",
    output: `3 +1 = 4
5 +1 = 6
11 +1 = 12
55 +1 = 56
27 +1 = 28
0 +1 = 1
Round 10
Coke`,
    code: `main() {
  List<int> data = [3, 5, 11, 55, 27, 0];
  for (int value in data) {
    print("$value +1 = \${value + 1}");
  }

  int c1 = 10;
  while (c1 < 5) {
    print("Loop $c1");
    c1++;
  }

  int c2 = 10;
  do {
    print("Round $c2");
    c2++;
  } while (c2 < 5);

  int choice = 3;
  switch (choice) {
    case 1: print("Est"); break;
    case 2: print("Pepsi"); break;
    case 3: print("Coke"); break;
    case 4: print("Fanta"); break;
    default: print("Water");
  }
}`
  },
  {
    id: "lab-io",
    category: "class",
    badge: "ตัวอย่างในห้อง",
    title: "InputOutput.dart — การรับค่า String และแปลงเป็น int",
    description: "เปรียบเทียบการบวก String (ต่อข้อความ) กับการแปลง int.parse() แล้วบวกเลขจริง",
    output: `Enter Num1 : 10
Enter Num2 : 20
10 + 20 = 1020
10 + 20 = 30`,
    code: `import 'dart:io';

main() {
  stdout.write("Enter Num1 : ");
  var data1 = stdin.readLineSync()!;
  stdout.write("Enter Num2 : ");
  var data2 = stdin.readLineSync()!;

  var data3 = data1 + data2; // ต่อข้อความ
  print("$data1 + $data2 = $data3");

  int n1 = int.parse(data1);
  int n2 = int.parse(data2);
  print("$n1 + $n2 = \${n1 + n2}");
}`
  }
];
