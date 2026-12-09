(function () {
  "use strict";

  // 仿照老师“给一段 LC-3 代码、挖掉一两行或补写指令”的考法自编的模拟题。
  // 全部取材于 Ch5 / Ch7 / Ch8 / Ch9 课件中出现过的程序，标注为模拟题，非原卷。
  StudyHub.registerCourseData("cps2390", "questions", (StudyHub.courseData.cps2390.questions || []).concat([
    {
      id: "cps2390-code-01", unitId: "ch7", category: "courseware", type: "short", input: true,
      stem: `下面的 LC-3 程序统计键盘输入字符在字符串中出现的次数。请补全空白 ______ 处的一条指令。

.ORIG x3000
      AND   R2, R2, #0    ; R2 = 0，计数器
      LD    R3, PTR       ; R3 指向字符串
      TRAP  x23           ; 从键盘读入字符到 R0
      LDR   R1, R3, #0    ; R1 = 第一个字符
TEST  ADD   R4, R1, #-4   ; 测试是否 EOT (x04)
      BRz   OUTPUT
      NOT   R1, R1
      ADD   R1, R1, #1
      ADD   R1, R1, R0    ; 计算 R0 - R1
      ______              ; 若不相等，读下一个字符
      ADD   R2, R2, #1
GETCHAR ADD R3, R3, #1
      LDR   R1, R3, #0
      BRnzp TEST
OUTPUT LD    R0, ASCII
      ADD   R0, R0, R2
      TRAP  x21
      TRAP  x25
ASCII .FILL x0030
PTR   .FILL x4000
      .END`,
      reference: "BRnp GETCHAR",
      explanation: "前面的 NOT/ADD 序列计算 R0 − R1；结果非零（Z=0）说明两字符不同，应跳到 GETCHAR 读下一个字符；相等时顺序执行 ADD R2,R2,#1 让计数加一。",
      source: "PPT · 自编模拟题（非原卷） · Ch7"
    },
    {
      id: "cps2390-code-02", unitId: "ch7", category: "courseware", type: "short", input: true,
      stem: "某 LC-3 程序用 R2 作计数器：从 x4000 开始的字符串中逐个读出字符，与键盘输入的字符比较，相等就让 R2 加 1，读到 x0000（EOT）时结束，并把 R2 加上 x30 后用 TRAP x21 输出。程序结束时 R2 表示什么？",
      reference: "键盘输入字符在该字符串中出现的次数。",
      explanation: "R2 初值为 0，每匹配一次加 1；字符串以 x0000 结尾，因此循环结束后 R2 就是该字符出现的次数（程序只适用于不超过 9 次的情况）。",
      source: "PPT · 自编模拟题（非原卷） · Ch7"
    },
    {
      id: "cps2390-code-03", unitId: "ch8", category: "courseware", type: "short", input: true,
      stem: `下面的子程序求一个整数数组的和。请补全循环末尾的空白 ______。

ArraySum ST   R0, ASumR0
         ST   R1, ASumR1
         ST   R3, ASumR3
         AND  R2, R2, #0     ; 和清零
         ADD  R1, R1, #0     ; 检查元素个数
         BRnz ASDone         ; 若 <= 0，直接结束
ASLoop   LDR  R3, R0, #0     ; 取一个元素
         ADD  R2, R2, R3     ; 累加到 R2
         ADD  R0, R0, #1     ; 指向下一个元素
         ADD  R1, R1, #-1    ; 计数器减一
         ______              ; R1 > 0 时继续循环
ASDone   LD   R3, ASumR3
         LD   R1, ASumR1
         LD   R0, ASumR0
         RET
ASumR0   .BLKW 1
ASumR1   .BLKW 1
ASumR3   .BLKW 1`,
      reference: "BRp ASLoop",
      explanation: "R1 每轮减 1，减到 0 时应退出循环。BRp 只在结果为正（R1>0）时跳回 ASLoop；若写成 BRzp 会在 R1=0 时多累加一个元素。",
      source: "PPT · 自编模拟题（非原卷） · Ch8"
    },
    {
      id: "cps2390-code-04", unitId: "ch8", category: "courseware", type: "short", input: true,
      stem: "ArraySum 子程序开头先保存 R0、R1、R3，结尾再恢复并 RET。按照它的注释与代码，调用者应在哪个寄存器放入数组起始地址、哪个寄存器放入元素个数？子程序把求和结果放在哪个寄存器？",
      reference: "R0 = 数组起始地址，R1 = 元素个数；结果（和）放在 R2。",
      explanation: "注释写明输入为 R0（pointer）与 R1（size），输出为 R2（sum）；子程序先保存会被修改的寄存器，返回前恢复，符合 callee-save 约定。",
      source: "PPT · 自编模拟题（非原卷） · Ch8"
    },
    {
      id: "cps2390-code-05", unitId: "ch8", category: "courseware", type: "short", input: true,
      stem: `下面的子程序把 R0 压入以 R6 为栈指针的栈。请补全空白 ______。

PUSH  ______            ; 先移动栈指针腾出位置
      STR  R0, R6, #0   ; 把 R0 写入栈顶
      RET`,
      reference: "ADD R6, R6, #-1",
      explanation: "LC-3 的栈向低地址方向增长；push 必须先把 R6 减 1 得到新的栈顶地址，再用 STR 写入，否则会覆盖原来的栈顶数据。",
      source: "PPT · 自编模拟题（非原卷） · Ch8"
    },
    {
      id: "cps2390-code-06", unitId: "ch8", category: "courseware", type: "short", input: true,
      stem: `队列用 R3 指向队头前一个位置、R4 指向队尾。下面是从队列取出和插入元素的代码，请补全插入部分的空白 ______。

; 出队
ADD R3, R3, #1
LDR R0, R3, #0
; 入队（把 R0 放到队尾）
ADD R4, R4, #1
______`,
      reference: "STR R0, R4, #0",
      explanation: "入队先把队尾指针 R4 前移一个位置，再用 STR 把 R0 存到新的队尾地址。",
      source: "PPT · 自编模拟题（非原卷） · Ch8"
    },
    {
      id: "cps2390-code-07", unitId: "ch8", category: "courseware", type: "short", input: true,
      stem: `下面的子程序比较两个以 x0000 结尾的字符串，相等时 R5=0，不等时 R5=1。请补全空白 ______。

STRCMP   ST   R0, SaveR0
         ST   R1, SaveR1
         ST   R2, SaveR2
         ST   R3, SaveR3
         AND  R5, R5, #0      ; 先假设相等
NEXTCHAR LDR  R2, R0, #0      ; 字符串 1 的字符
         LDR  R3, R1, #0      ; 字符串 2 的字符
         BRnp COMPARE
         ADD  R2, R2, #0
         BRz  DONE            ; 两个字符串同时结束，相等
COMPARE  NOT  R2, R2
         ADD  R2, R2, #1
         ADD  R2, R2, R3      ; 若为 0，说明两字符相等
         ______               ; 不等则跳到 FAIL
         ADD  R0, R0, #1
         ADD  R1, R1, #1
         BR   NEXTCHAR
FAIL     ADD  R5, R5, #1
DONE     LD   R0, SaveR0
         LD   R1, SaveR1
         LD   R2, SaveR2
         LD   R3, SaveR3
         RET`,
      reference: "BRnp FAIL",
      explanation: "R2−R3 非零（Z=0）说明当前字符不同，BRnp 跳到 FAIL 把 R5 置 1；相等时继续比较下一个字符。",
      source: "PPT · 自编模拟题（非原卷） · Ch8"
    },
    {
      id: "cps2390-code-08", unitId: "ch8", category: "courseware", type: "short", input: true,
      stem: `下面的程序用 .STRINGZ 定义的字符串逐字符输出。请补全循环中的空白 ______。

.ORIG x3000
      LEA  R1, HELLO     ; R1 指向字符串
LOOP  LDR  R0, R1, #0    ; 取一个字符
      ______             ; 若为 null 字符 (x0000)，结束
      TRAP x21           ; 输出该字符
      ADD  R1, R1, #1    ; 指向下一个字符
      BR   LOOP
DONE  TRAP x25           ; HALT
HELLO .STRINGZ "Hello, World!"
      .END`,
      reference: "BRz DONE",
      explanation: "LDR 把字符装入 R0 并设置条件码；读到 x0000 时 Z=1，BRz DONE 跳出循环，否则继续输出下一个字符。",
      source: "PPT · 自编模拟题（非原卷） · Ch8"
    },
    {
      id: "cps2390-code-09", unitId: "ch9", category: "courseware", type: "short", input: true,
      stem: `下面的程序用轮询方式从键盘读入一个字符到 R0。请补全等待就绪的空白 ______。

START LDI R1, A        ; 读 KBSR
      ______           ; 未就绪就继续等待
      LDI R0, B        ; 读 KBDR
      BRnzp NEXT
A     .FILL xFE00      ; KBSR 地址
B     .FILL xFE02      ; KBDR 地址`,
      reference: "BRzp START",
      explanation: "KBSR 的 bit15 是 ready 位，读到 1 时数值为负。BRzp 在 bit15=0（未就绪）时跳回 START 继续轮询；就绪后顺序执行，读取 KBDR。",
      source: "PPT · 自编模拟题（非原卷） · Ch9"
    },
    {
      id: "cps2390-code-10", unitId: "ch9", category: "courseware", type: "short", input: true,
      stem: `下面是屏幕输出的 TRAP 服务例程，把 R0 中的字符显示到显示器。请补全空白 ______。

.ORIG x0420
      ST   R1, SaveR1
Try   LDI  R1, A       ; 读 DSR
      BRzp Try         ; 一直等到显示器就绪
      ______           ; 把 R0 写入 DDR
      LD   R1, SaveR1
      RTI
A     .FILL xFE04      ; DSR 地址
B     .FILL xFE06      ; DDR 地址
SaveR1 .BLKW 1
      .END`,
      reference: "STI R0, B",
      explanation: "DSR 的 ready 位为 1 才跳出轮询；随后用 STI 把 R0 写到 DDR (xFE06) 显示字符，最后恢复寄存器并 RTI 返回。",
      source: "PPT · 自编模拟题（非原卷） · Ch9"
    },
    {
      id: "cps2390-code-11", unitId: "ch9", category: "courseware", type: "short", input: true,
      stem: `下面是 HALT 服务例程的核心部分，通过清 MCR 的 bit15 停止时钟。请补全空白 ______。

      LDI  R1, MCR       ; 读当前 MCR
      LD   R0, MASK      ; 掩码 x7FFF
      ______             ; 把 bit15 清零
      STI  R1, MCR       ; 写回，停止时钟
MASK  .FILL x7FFF
MCR   .FILL xFFFE`,
      reference: "AND R1, R1, R0",
      explanation: "MASK=x7FFF 只有 bit15 为 0；与 MCR 相与后 bit15 被清零、其余位不变，写回 MCR 即停止时钟。",
      source: "PPT · 自编模拟题（非原卷） · Ch9"
    },
    {
      id: "cps2390-code-12", unitId: "ch5", category: "courseware", type: "short", input: true,
      stem: "LC-3 没有 SUB 指令。请只使用 ADD、AND、NOT，写出把 R2 置为 R3 − R4 的指令序列（每条指令占一行）。",
      reference: "NOT R4, R4; ADD R4, R4, #1; ADD R2, R3, R4",
      explanation: "先用 NOT R4,R4 取反，再 ADD R4,R4,#1 得到 −R4（补码取负），最后 ADD R2,R3,R4 完成 R3 + (−R4)。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-code-13", unitId: "ch9", category: "courseware", type: "short", input: true,
      stem: `下面的代码通过清除 PSR 的 bit14 关闭中断。请补全空白 ______。

      LDI R1, PSR        ; 读当前 PSR
      LD  R2, INTMASK    ; 掩码 xBFFF
      ______             ; 清除 bit14
      STI R2, PSR        ; 写回，关闭中断
PSR     .FILL xFFFC
INTMASK .FILL xBFFF`,
      reference: "AND R2, R2, R1",
      explanation: "INTMASK=xBFFF 的 bit14 为 0；与 PSR 相与后 bit14 被清零、其余位保留，写回 PSR 即禁止中断。",
      source: "PPT · 自编模拟题（非原卷） · Ch9"
    },
    {
      id: "cps2390-reg-01", unitId: "ch5", category: "courseware",
      stem: "在 LC-3 中，保存“下一条将要执行指令的地址”的寄存器是：",
      options: [
        { id: "a", text: "程序计数器 PC" },
        { id: "b", text: "指令寄存器 IR" },
        { id: "c", text: "存储器数据寄存器 MDR" },
        { id: "d", text: "通用寄存器 R7" }
      ],
      answer: "a",
      explanation: "PC 始终保存下一条要取指执行的指令地址；取指完成后 PC 会自增，指向下一条。IR 保存的是当前正在执行的指令。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-reg-02", unitId: "ch5", category: "courseware",
      stem: "保存“当前正在执行的指令”的寄存器是：",
      options: [
        { id: "a", text: "PC" },
        { id: "b", text: "IR" },
        { id: "c", text: "R7" },
        { id: "d", text: "PSR" }
      ],
      answer: "b",
      explanation: "取指阶段把指令从内存读到 IR，译码与执行阶段都使用 IR 中的指令；此时 PC 已经指向了下一条指令。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-reg-03", unitId: "ch5", category: "courseware",
      stem: "执行 JSR（跳转到子程序）时，返回地址被保存在哪个寄存器中？",
      options: [
        { id: "a", text: "R6" },
        { id: "b", text: "R7" },
        { id: "c", text: "PC" },
        { id: "d", text: "IR" }
      ],
      answer: "b",
      explanation: "JSR / JSRR 会把返回地址（PC 的当前值）存入 R7，子程序结束用 RET（即 JMP R7）返回。注意 TRAP 不用 R7，而是用系统栈保存 PC / PSR。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-reg-04", unitId: "ch5", category: "courseware",
      stem: "在 LC-3 程序中，通常约定用作栈指针（stack pointer）的寄存器是：",
      options: [
        { id: "a", text: "R5" },
        { id: "b", text: "R6" },
        { id: "c", text: "R7" },
        { id: "d", text: "R0" }
      ],
      answer: "b",
      explanation: "R6 常被约定为栈指针 SP；R7 固定用作子程序返回地址；R5 常被用作帧指针或存放标志结果（例如 STRCMP 中存放比较结果）。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-reg-05", unitId: "ch5", category: "courseware",
      stem: "下列哪条指令执行后，不会更新条件码 N / Z / P？",
      options: [
        { id: "a", text: "ADD R0, R1, R2" },
        { id: "b", text: "LD  R0, LABEL" },
        { id: "c", text: "ST  R0, LABEL" },
        { id: "d", text: "LEA R0, LABEL" }
      ],
      answer: "c",
      explanation: "只有把结果写入通用寄存器的指令才会更新条件码：ADD / AND / NOT / LD / LDR / LDI / LEA 都会写寄存器。ST / STR 把寄存器内容写到内存，不写回寄存器，所以不改 N / Z / P。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-reg-06", unitId: "ch5", category: "courseware",
      stem: "若 R2 的值为 0，执行 ADD R1, R2, #0 之后，条件码的状态是：",
      options: [
        { id: "a", text: "N = 1" },
        { id: "b", text: "Z = 1" },
        { id: "c", text: "P = 1" },
        { id: "d", text: "N、Z、P 都为 0" }
      ],
      answer: "b",
      explanation: "ADD 把 R2 + 0 写入 R1，结果为 0，因此 Z = 1、N = 0、P = 0。条件码反映的是“最近一次写入寄存器的结果”。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-reg-07", unitId: "ch5", category: "courseware",
      stem: "执行 AND R3, R3, #0 之后，条件码的状态是：",
      options: [
        { id: "a", text: "N = 1" },
        { id: "b", text: "Z = 1" },
        { id: "c", text: "P = 1" },
        { id: "d", text: "保持不变" }
      ],
      answer: "b",
      explanation: "任何数与 0 按位与结果都是 0，写入 R3 后 Z = 1。这也是“清零一个寄存器并设置 Z 标志”的常用写法。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-reg-08", unitId: "ch5", category: "courseware",
      stem: "想判断某寄存器中的值是否为负数，若为负则跳转，应使用：",
      options: [
        { id: "a", text: "BRz" },
        { id: "b", text: "BRn" },
        { id: "c", text: "BRp" },
        { id: "d", text: "BR" }
      ],
      answer: "b",
      explanation: "条件码 N = 1 表示最近结果为负；BRn 在 N = 1 时跳转。BRz 对应零，BRp 对应正，BR（即 BRnzp）无条件跳转。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-reg-09", unitId: "ch5", category: "courseware", type: "short", input: true,
      stem: "只用一条 LC-3 指令，把 R0 清零，并使条件码 Z = 1（N = 0、P = 0）。写出该指令。",
      reference: "AND R0, R0, #0",
      explanation: "任何数与 0 按位与都得 0，结果写入 R0 后 Z 置 1，达到“清零 + 设置条件码”的目的。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-reg-10", unitId: "ch5", category: "courseware",
      stem: "执行 GETC（TRAP x20）从键盘读入一个字符后，该字符被放在哪个寄存器中？",
      options: [
        { id: "a", text: "R0" },
        { id: "b", text: "R1" },
        { id: "c", text: "键盘数据寄存器 KBDR" },
        { id: "d", text: "R7" }
      ],
      answer: "a",
      explanation: "GETC 服务例程先从设备寄存器 KBDR（xFE02）读取字符，再把它复制到 R0 返回给用户程序；用户程序只需使用 R0 中的字符。",
      source: "PPT · 自编模拟题（非原卷） · Ch5"
    },
    {
      id: "cps2390-reg-11", unitId: "ch4", category: "courseware",
      stem: "在冯·诺依曼模型中，保存“当前访存地址”的寄存器和保存“读出或写入数据”的寄存器分别是：",
      options: [
        { id: "a", text: "PC 与 IR" },
        { id: "b", text: "MAR 与 MDR" },
        { id: "c", text: "IR 与 PC" },
        { id: "d", text: "MDR 与 MAR" }
      ],
      answer: "b",
      explanation: "MAR（Memory Address Register）放要访问的地址，MDR（Memory Data Register）放从内存读出或要写入的数据。PC 存指令地址，IR 存当前指令，不要混淆。",
      source: "PPT · 自编模拟题（非原卷） · Ch4"
    },
    {
      id: "cps2390-reg-12", unitId: "ch9", category: "courseware",
      stem: "执行 TRAP 指令进入 OS 服务例程时，硬件会把哪些内容压入系统栈保存？",
      options: [
        { id: "a", text: "R7 与 R6" },
        { id: "b", text: "PC 与 PSR" },
        { id: "c", text: "R0 与 R1" },
        { id: "d", text: "MAR 与 MDR" }
      ],
      answer: "b",
      explanation: "TRAP（以及中断）由硬件把当前的 PC 和 PSR 压入系统栈，切换到 supervisor mode 后按向量跳转；返回时 RTI 从系统栈弹出 PSR 和 PC。这与 JSR 用 R7 保存返回地址不同。",
      source: "PPT · 自编模拟题（非原卷） · Ch9"
    }
  ]));
})();
