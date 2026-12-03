(function () {
  "use strict";

  StudyHub.registerCourseData("cps2390", "questions", (StudyHub.courseData.cps2390.questions || []).concat([
    {
      id: "cps2390-mid17-tf-01", unitId: "ch1", category: "instructor",
      stem: "Assembly language programs written for the Mac will run on the Mac after being assembled to the Mac's ISA. They will also execute on the PC, after being assembled to the PC's ISA.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "汇编语言与具体 ISA 绑定；为 Mac ISA 汇编的程序不能直接在 PC 上运行，必须针对 PC 的 ISA 重新编写/汇编。",
      source: "Midterm Fall 2017 (Zhang) · T/F 1"
    },
    {
      id: "cps2390-mid17-tf-02", unitId: "ch2", category: "instructor",
      stem: "1111111111111111 is the largest 2's complement representation for the negative integer in LC-3.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "16 位全 1 表示 −1，是最大的负整数；最小的负数是 1000…0000（−32768）。",
      source: "Midterm Fall 2017 (Zhang) · T/F 2"
    },
    {
      id: "cps2390-mid17-tf-03", unitId: "ch3", category: "instructor",
      stem: "The two outputs of a latch are always the complement of each other.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "基本 RS latch 的 Q 与 Q' 在设计上互为反相；不稳定状态除外。",
      source: "Midterm Fall 2017 (Zhang) · T/F 3"
    },
    {
      id: "cps2390-mid17-tf-04", unitId: "ch4", category: "instructor",
      stem: "All 8-bit address spaces are byte addressable.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "地址空间位数不决定 addressability；8 位地址空间也可以按字寻址。",
      source: "Midterm Fall 2017 (Zhang) · T/F 4"
    },
    {
      id: "cps2390-mid17-tf-05", unitId: "ch2", category: "instructor",
      stem: "Every ASCII code corresponds to a key on the keyboard that can produce a character on the screen of the monitor.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "ASCII 还包含控制字符（如换行、响铃），并不都有对应可打印字符或按键。",
      source: "Midterm Fall 2017 (Zhang) · T/F 5"
    },
    {
      id: "cps2390-mid17-tf-06", unitId: "ch8", category: "instructor",
      stem: "In the LC-3, the JSR instruction can jump to any memory location from x0000 to xFFFF.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "JSR 的 11 位偏移只能覆盖约 ±1K 字；JSRR 才可跳转到寄存器中的任意地址。",
      source: "Midterm Fall 2017 (Zhang) · T/F 6"
    },
    {
      id: "cps2390-mid17-tf-07", unitId: "ch5", category: "instructor",
      stem: "For the LC-3 ISA, the LDR instruction requires an Execute phase.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "本卷答案键为 F；LDR 需要 EVALUATE ADDRESS 计算基址加偏移，但按该课程划分没有独立的 EXECUTE 阶段。以课件阶段定义为准。",
      source: "Midterm Fall 2017 (Zhang) · T/F 7"
    },
    {
      id: "cps2390-mid17-tf-08", unitId: "ch3", category: "instructor",
      stem: "It is possible for an 8:3 encoder to have 3 out of the eight inputs asserted.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "普通 encoder 通常假定只有一个输入有效，但硬件上多个输入可以同时为 1；优先级 encoder 会输出最高优先级输入。",
      source: "Midterm Fall 2017 (Zhang) · T/F 8"
    },
    {
      id: "cps2390-mid17-tf-09", unitId: "ch9", category: "instructor",
      stem: "In the LC-3, when a key on the keyboard is pressed, KBDR holds the 2's complement representation of that key.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "KBDR 保存的是按键的 ASCII 编码，不是补码数值。",
      source: "Midterm Fall 2017 (Zhang) · T/F 9"
    },
    {
      id: "cps2390-mid17-tf-10", unitId: "ch9", category: "instructor",
      stem: "A computer has a 16-bit address space A[15:0]. If all addresses having bits A[15:14]=11 are allocated to I/O device registers, then the maximum number of actual word-addressable memory locations is 2^14.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "高 2 位为 11 只占 1/4 地址空间；剩余 00、01、10 三组，共 3×2^14 个地址可用于内存。",
      source: "Midterm Fall 2017 (Zhang) · T/F 10"
    },
    {
      id: "cps2390-mid17-tf-11", unitId: "ch9", category: "instructor",
      stem: "If an Instruction cycle is stopped using a HALT instruction, it cannot be reinitiated using any other instruction.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "HALT 清除 MCR 的时钟使能位，机器停止；普通指令无法重新启动时钟。",
      source: "Midterm Fall 2017 (Zhang) · T/F 11"
    },
    {
      id: "cps2390-mid17-tf-12", unitId: "ch9", category: "instructor",
      stem: "To enable interrupt-driven I/O for the keyboard in the LC-3, bit 15 of the KBSR should be set to 1.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "bit15 是 ready 位；中断使能位是 bit14。",
      source: "Midterm Fall 2017 (Zhang) · T/F 12"
    },
    {
      id: "cps2390-mid17-tf-13", unitId: "ch7", category: "instructor",
      stem: "The .END pseudo-op is translated into the halt opcode. It stops execution of the program.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: ".END 只告诉汇编器结束处理，不生成 HALT；运行时停止用 TRAP x25。",
      source: "Midterm Fall 2017 (Zhang) · T/F 13"
    },
    {
      id: "cps2390-mid17-tf-14", unitId: "ch4", category: "instructor",
      stem: "The EXECUTE phase of the instruction cycle is accompanied by a test for the interrupt signal.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "中断在指令边界检测；本课程试卷把检测点归在 STORE RESULT 阶段，而不是 EXECUTE。两种说法都强调不会打断当前指令。",
      source: "Midterm Fall 2017 (Zhang) · T/F 14"
    },
    {
      id: "cps2390-mid17-tf-15", unitId: "ch7", category: "instructor",
      stem: "The Location Counter is a device that is used to translate an assembly language program but not used to execute that program.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "location counter 是汇编器内部状态，用于分配地址；运行时不存在这个“设备”。",
      source: "Midterm Fall 2017 (Zhang) · T/F 15"
    },
    {
      id: "cps2390-mid17-tf-16", unitId: "ch9", category: "instructor",
      stem: "A device register holds either the data being transferred between the I/O device and the computer, or information about the I/O device.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "数据寄存器存传输数据，控制/状态寄存器存设备信息。",
      source: "Midterm Fall 2017 (Zhang) · T/F 16"
    },
    {
      id: "cps2390-mid17-tf-17", unitId: "ch9", category: "instructor",
      stem: "An I/O device can signal the microprocessor when it needs to interact with it. This form of interaction is known as polling.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "设备主动发信号是 interrupt；polling 是 CPU 反复查询状态。",
      source: "Midterm Fall 2017 (Zhang) · T/F 17"
    },
    {
      id: "cps2390-mid17-tf-18", unitId: "ch9", category: "instructor",
      stem: "In the LC-3, the clock is stopped by invoking the HALT subroutine via the TRAP instruction.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "HALT 即 TRAP x25，服务例程清除 MCR 的时钟使能位。",
      source: "Midterm Fall 2017 (Zhang) · T/F 18"
    },
    {
      id: "cps2390-mid17-tf-19", unitId: "ch9", category: "instructor",
      stem: "The JSR instruction performs exactly the same function as the TRAP instruction.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "两者都转移控制并保存返回地址，但 JSR 是普通子程序调用（R7），TRAP 进入 OS 服务例程（系统栈、向量表、特权切换）。",
      source: "Midterm Fall 2017 (Zhang) · T/F 19"
    },
    {
      id: "cps2390-mid17-tf-20", unitId: "ch9", category: "instructor",
      stem: "Changing R7 without saving its contents during a service routine is problematic as it destroys the linkage back to the initiating program.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "R7 保存 JSR 的返回地址；服务例程若改 R7 又不保存，RET 就无法回到调用者。",
      source: "Midterm Fall 2017 (Zhang) · T/F 20"
    },

    {
      id: "cps2390-mid17-mc-01", unitId: "ch5", category: "instructor",
      stem: "Which instruction performs the exact same function as JMP?",
      options: [
        { id: "a", text: "BRnz" },
        { id: "b", text: "BRnp" },
        { id: "c", text: "BRnzp" },
        { id: "d", text: "none" }
      ],
      answer: "d",
      explanation: "BRnzp 是无条件分支，但目标由 PC 相对偏移给出；JMP 的目标来自寄存器，二者并不完全相同，所以选 none。",
      source: "Midterm Fall 2017 (Zhang) · MCQ 1"
    },
    {
      id: "cps2390-mid17-mc-02", unitId: "ch3", category: "instructor",
      stem: "Circuit A is a 1-bit adder; circuit B is a 1-bit multiplier. Which statement is true?",
      options: [
        { id: "a", text: "Circuit A has more gates than circuit B" },
        { id: "b", text: "Circuit B has more gates than circuit A" },
        { id: "c", text: "Circuit A has the same number of gates as circuit B" },
        { id: "d", text: "Neither circuit can be built with gates" }
      ],
      answer: "a",
      explanation: "1 位全加器需要 XOR、AND、OR 等更多门；1 位乘法只是一个 AND 门。",
      source: "Midterm Fall 2017 (Zhang) · MCQ 2"
    },
    {
      id: "cps2390-mid17-mc-03", unitId: "ch3", category: "instructor",
      stem: "If m is a power of 2, the number of select lines required for an m-input mux is:",
      options: [
        { id: "a", text: "m" },
        { id: "b", text: "2^m" },
        { id: "c", text: "log2(m)" },
        { id: "d", text: "2*m" }
      ],
      answer: "c",
      explanation: "m 路输入需要 log2(m) 条 select 线来编码选择。",
      source: "Midterm Fall 2017 (Zhang) · MCQ 3"
    },
    {
      id: "cps2390-mid17-mc-04", unitId: "ch3", category: "instructor",
      stem: "Of the following circuits, the one which involves storage is:",
      options: [
        { id: "a", text: "RS Latch" },
        { id: "b", text: "mux" },
        { id: "c", text: "NAND" },
        { id: "d", text: "decoder" }
      ],
      answer: "a",
      explanation: "RS latch 有反馈，可以保持状态；mux、NAND、decoder 都是组合逻辑。",
      source: "Midterm Fall 2017 (Zhang) · MCQ 4"
    },
    {
      id: "cps2390-mid17-mc-05", unitId: "ch8", category: "instructor",
      stem: "If R3 contains x5000 and the JSRR instruction is stored in x4000, the value of the PC after execution of JSRR R3 is:",
      options: [
        { id: "a", text: "x4000" },
        { id: "b", text: "the contents of memory location x5000" },
        { id: "c", text: "x5000" },
        { id: "d", text: "the contents of memory location x4000" }
      ],
      answer: "c",
      explanation: "JSRR 把基址寄存器 R3 的内容 x5000 装入 PC。",
      source: "Midterm Fall 2017 (Zhang) · MCQ 5"
    },
    {
      id: "cps2390-mid17-mc-06", unitId: "ch5", category: "instructor",
      stem: "Control instructions change the value of PC in the:",
      options: [
        { id: "a", text: "FETCH phase" },
        { id: "b", text: "EVALUATE ADDRESS phase" },
        { id: "c", text: "EXECUTE phase" },
        { id: "d", text: "DECODE phase" }
      ],
      answer: "c",
      explanation: "分支/跳转在 EXECUTE 阶段把新地址写入 PC。",
      source: "Midterm Fall 2017 (Zhang) · MCQ 6"
    },
    {
      id: "cps2390-mid17-mc-07", unitId: "ch5", category: "instructor",
      stem: "Which of the following instructions needs an EVALUATE ADDRESS phase?",
      options: [
        { id: "a", text: "ADD" },
        { id: "b", text: "LDR" },
        { id: "c", text: "NOT" },
        { id: "d", text: "JMP" }
      ],
      answer: "b",
      explanation: "LDR 必须计算 base+offset 的有效地址；ADD/NOT 只操作寄存器，JMP 直接使用寄存器内容。",
      source: "Midterm Fall 2017 (Zhang) · MCQ 7"
    },
    {
      id: "cps2390-mid17-mc-08", unitId: "ch9", category: "instructor",
      stem: "The test for an interrupt signal is generally done in which phase of the instruction cycle?",
      options: [
        { id: "a", text: "DECODE" },
        { id: "b", text: "OPERAND EVALUATION" },
        { id: "c", text: "EXECUTE" },
        { id: "d", text: "STORE RESULT" }
      ],
      answer: "d",
      explanation: "本卷答案键为 STORE RESULT；等价地说是在指令边界检测，确保当前指令完整执行后再处理中断。",
      source: "Midterm Fall 2017 (Zhang) · MCQ 8"
    },
    {
      id: "cps2390-mid17-mc-09", unitId: "ch7", category: "instructor",
      stem: "In order to process the instruction LD R1, A:",
      options: [
        { id: "a", text: "the location labeled A must appear in the program before the LD instruction" },
        { id: "b", text: "the location labeled A can appear anywhere in the program" },
        { id: "c", text: "A may not appear in the program provided there is a pseudo-op .EXTERNAL A" },
        { id: "d", text: "both b and c" }
      ],
      answer: "d",
      explanation: "符号可后向定义（第一遍建表），也可通过 .EXTERNAL 由其他模块提供。",
      source: "Midterm Fall 2017 (Zhang) · MCQ 9"
    },
    {
      id: "cps2390-mid17-mc-10", unitId: "ch4", category: "instructor",
      stem: "Memory is ALWAYS accessed in the following phase of an instruction cycle:",
      options: [
        { id: "a", text: "EVALUATE ADDRESS" },
        { id: "b", text: "DECODE" },
        { id: "c", text: "FETCH" },
        { id: "d", text: "EXECUTE" }
      ],
      answer: "c",
      explanation: "每条指令都必须先从内存取指，所以 FETCH 一定访存。",
      source: "Midterm Fall 2017 (Zhang) · MCQ 10"
    },

    {
      id: "cps2390-mid17-p1", unitId: "ch9", category: "instructor", type: "short", input: false,
      stem: "程序阅读：程序从 ASCII=x0041 开始，每次输出一个字符后加 1，直到达到 x004A 前停止。它会输出什么？",
      reference: "ABCDEFGHI（x41 到 x49，共 9 个字符）。",
      explanation: "循环条件用 R0 与 −x4A 相加，等于 0 时停止；因此不输出 x4A 的 'J'。",
      source: "Midterm Fall 2017 (Zhang) · Programming 1"
    },
    {
      id: "cps2390-mid17-p2", unitId: "ch6", category: "instructor", type: "short", input: false,
      stem: "程序阅读：程序把 x4000 中的值左移 8 次，再与 xFF00 比较；若高 8 位与低 8 位相同则 R5=1，否则 R5=0。它在检查什么？",
      reference: "检查 x4000 中值的高 8 位与低 8 位是否相同。",
      explanation: "左移 8 次把低 8 位移到高位，再与掩码 xFF00 比较，即可判断两半是否相等。",
      source: "Midterm Fall 2017 (Zhang) · Programming 2"
    },
    {
      id: "cps2390-mid17-p3", unitId: "ch9", category: "instructor", type: "short", input: false,
      stem: "填空题：程序应输出 ABCFGH。它先输出字符串 ABC，再把每个字符加 5 后输出。请补全 (a)–(d)。",
      reference: "(a) ADD R1, R1, #1；(b) TRAP x25；(c) ADD R0, R0, #5；(d) BRzp K。",
      explanation: "第一段逐字符输出到 0；第二段对每个字符加 5，等待 DSR 就绪后写 DDR。",
      source: "Midterm Fall 2017 (Zhang) · Programming 3"
    },
    {
      id: "cps2390-mid17-p4", unitId: "ch9", category: "instructor", type: "short", input: false,
      stem: "填空题：程序提示用户输入姓名，读到 Enter（x0A）后停止，并把 \"Hello, name\" 输出。请补全 (a)–(d)。",
      reference: "(a) LD R3, NEGENTER；(b) STR R0, R1, #0；(c) ADD R1, R1, #1；(d) STR R2, R1, #0（R2 此时为 0）。",
      explanation: "先把指针移到 HELLO 字符串末尾；循环读字符并写入，遇 Enter 后写入 0 终止。",
      source: "Midterm Fall 2017 (Zhang) · Programming 4"
    },
    {
      id: "cps2390-mid17-p5", unitId: "ch9", category: "instructor", type: "short", input: false,
      stem: "编程题：检查 x4000 中的值是否为合法 ASCII 码（0–127）；若是则输出该字符，否则不输出。请写出主要逻辑。",
      reference: "LDI R0, x4000；若 R0 < 0 则结束；与 −127 相加，若结果 > 0 则结束；否则 OUT 输出，最后 HALT。",
      explanation: "ASCII 合法范围是 0–127；用负数判断与 −127 比较即可覆盖两端。",
      source: "Midterm Fall 2017 (Zhang) · Programming 5"
    }
  ]));
})();
