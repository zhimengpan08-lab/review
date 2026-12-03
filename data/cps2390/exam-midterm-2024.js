(function () {
  "use strict";

  StudyHub.registerCourseData("cps2390", "questions", (StudyHub.courseData.cps2390.questions || []).concat([
    {
      id: "cps2390-mid24-tf-01", unitId: "ch2", category: "instructor",
      stem: "If numbers are to be represented with 16 bits, we can represent more unique numbers if we use an unsigned integer representation than if we use signed integer representations.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "16 位无论有无符号都只有 2^16 种位模式；无符号只是把范围移到 0..65535，并不增加可表示的不同数值个数。",
      source: "Midterm Fall 2024 (Zhang) · T/F 1"
    },
    {
      id: "cps2390-mid24-tf-02", unitId: "ch2", category: "instructor",
      stem: "If we add the 2's complement representation of a number to itself, and if the sign bit does not change, the result will simply be the same as if we had shifted the original number one bit to the left and inserted a 0 at the right end.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "补码左移一位等价于乘 2；只要符号位不变即未溢出，结果与加自身相同。",
      source: "Midterm Fall 2024 (Zhang) · T/F 2"
    },
    {
      id: "cps2390-mid24-tf-03", unitId: "ch3", category: "instructor",
      stem: "For a logic circuit to work as a storage element it is necessary that the output be fed back to the input.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "反馈让电路保持状态；没有反馈的组合逻辑无法记忆。",
      source: "Midterm Fall 2024 (Zhang) · T/F 3"
    },
    {
      id: "cps2390-mid24-tf-04", unitId: "ch3", category: "instructor",
      stem: "A 3:8 decoder can't have 2 out of the eight outputs asserted.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "decoder 是 one-hot：每个输入组合只选通一条输出。",
      source: "Midterm Fall 2024 (Zhang) · T/F 4"
    },
    {
      id: "cps2390-mid24-tf-05", unitId: "ch4", category: "instructor",
      stem: "If a memory has an addressability of 16 bits then we need 4 bits to specify the address space.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "addressability 是每个地址的位数，与地址位数无关；地址空间大小取决于地址线数量。",
      source: "Midterm Fall 2024 (Zhang) · T/F 5"
    },
    {
      id: "cps2390-mid24-tf-06", unitId: "ch4", category: "instructor",
      stem: "The Processing unit interacts with memory using the Memory Address Register and the Memory Data Register.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "MAR 提供地址，MDR 暂存数据；这是处理单元与内存之间的接口。",
      source: "Midterm Fall 2024 (Zhang) · T/F 6"
    },
    {
      id: "cps2390-mid24-tf-07", unitId: "ch1", category: "instructor",
      stem: "It is possible to have a computer without some form of input or output device.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "没有输入无法给程序与数据，没有输出结果无法使用；I/O 是计算机系统的必要组成。",
      source: "Midterm Fall 2024 (Zhang) · T/F 7"
    },
    {
      id: "cps2390-mid24-tf-08", unitId: "ch5", category: "instructor",
      stem: "For the LC-3 ISA, the LD instruction does not require an EVALUATE ADDRESS phase.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "LD 使用 PC 相对寻址，需要先计算有效地址，因此需要 EVALUATE ADDRESS。",
      source: "Midterm Fall 2024 (Zhang) · T/F 8"
    },
    {
      id: "cps2390-mid24-tf-09", unitId: "ch7", category: "instructor",
      stem: "Some symbol table entries are created in the second pass of a two-pass assembler.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "符号表在第一遍扫描建立；第二遍只使用它来解析地址。",
      source: "Midterm Fall 2024 (Zhang) · T/F 9"
    },
    {
      id: "cps2390-mid24-tf-10", unitId: "ch4", category: "instructor",
      stem: "The number of operands required by an OPCODE depends on the opcode.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "不同 opcode 的指令格式不同，所需操作数个数也不同。",
      source: "Midterm Fall 2024 (Zhang) · T/F 10"
    },
    {
      id: "cps2390-mid24-tf-11", unitId: "ch7", category: "instructor",
      stem: "The .ORIG pseudo-op sets the PC to its initial value during the assembly process.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: ".ORIG 告诉汇编器把代码放到哪个地址，设置的是 location counter，不是运行时 PC。",
      source: "Midterm Fall 2024 (Zhang) · T/F 11"
    },
    {
      id: "cps2390-mid24-tf-12", unitId: "ch9", category: "instructor",
      stem: "To enable interrupt-driven I/O for the keyboard in the LC-3, bit 14 of the KBDR should be set to 1.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "中断使能位在 KBSR 的 bit14，不在 KBDR；KBDR 只存字符编码。",
      source: "Midterm Fall 2024 (Zhang) · T/F 12"
    },
    {
      id: "cps2390-mid24-tf-13", unitId: "ch7", category: "instructor",
      stem: "In LC-3 Assembly Language, all opcodes should be aligned for easier readability.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "本卷答案键为 T；把 opcode、操作数、注释分列对齐是汇编代码的常见书写规范，便于阅读与查错。",
      source: "Midterm Fall 2024 (Zhang) · T/F 13"
    },
    {
      id: "cps2390-mid24-tf-14", unitId: "ch7", category: "instructor",
      stem: "The data accessed by an assembly language program must be part of the same module that contains the instructions that specify the accesses.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "可用 .EXTERNAL 声明其他模块的符号，数据与指令不必在同一模块。",
      source: "Midterm Fall 2024 (Zhang) · T/F 14"
    },
    {
      id: "cps2390-mid24-tf-15", unitId: "ch9", category: "instructor",
      stem: "If bit 15 in the display status register DSR is set to 0 in the LC-3, the CPU can transfer an ASCII code to display on the monitor.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "DSR[15]=0 表示未就绪，CPU 必须继续等待。",
      source: "Midterm Fall 2024 (Zhang) · T/F 15"
    },
    {
      id: "cps2390-mid24-tf-16", unitId: "ch9", category: "instructor",
      stem: "The TRAP instruction stores the address of the instruction following the TRAP instruction in R0 before loading the PC with the starting address of the ISR routine.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "TRAP 不把返回地址放 R0；返回地址由系统栈保存，JSR 才用 R7。",
      source: "Midterm Fall 2024 (Zhang) · T/F 16"
    },
    {
      id: "cps2390-mid24-tf-17", unitId: "ch9", category: "instructor",
      stem: "The LC-3 uses special input/output instructions to communicate with I/O devices.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "LC-3 采用 memory-mapped I/O，用普通 LD/ST 访问设备寄存器。",
      source: "Midterm Fall 2024 (Zhang) · T/F 17"
    },
    {
      id: "cps2390-mid24-tf-18", unitId: "ch8", category: "instructor",
      stem: "If R6 is the stack pointer and each element in the stack occupies two memory locations, a push operation on the stack requires that R6 be incremented by 2.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "LC-3 栈向低地址增长，push 应让 R6 减 2，而不是加 2。",
      source: "Midterm Fall 2024 (Zhang) · T/F 18"
    },
    {
      id: "cps2390-mid24-tf-19", unitId: "ch8", category: "instructor",
      stem: "The JSR of LC-3 instruction can jump to a subroutine which is in any location of the memory space.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "JSR 只有 11 位 PC 相对偏移，范围约 ±1K 字；要跳到任意地址需用 JSRR。",
      source: "Midterm Fall 2024 (Zhang) · T/F 19"
    },

    {
      id: "cps2390-mid24-mc-01", unitId: "ch9", category: "instructor",
      stem: "The instruction TRAP x21 at location x4200 causes R7 to be loaded with:",
      options: [
        { id: "a", text: "x4200" },
        { id: "b", text: "contents of x4200" },
        { id: "c", text: "x4201" },
        { id: "d", text: "contents of x4201" }
      ],
      answer: "c",
      explanation: "答案键为 c，即下一条指令地址 x4201。严格按 LC-3 机制，TRAP 的返回地址压系统栈而非 R7；本题按试卷答案键作答。",
      source: "Midterm Fall 2024 (Zhang) · MCQ 1"
    },
    {
      id: "cps2390-mid24-mc-02", unitId: "ch8", category: "instructor",
      stem: "R6 is the stack pointer. What are the contents of R0 after this operation:\nLDR R0, R6, #0",
      options: [
        { id: "a", text: "The stack pointer" },
        { id: "b", text: "The value of the top of the stack" },
        { id: "c", text: "The value of the bottom of the stack" },
        { id: "d", text: "0" }
      ],
      answer: "b",
      explanation: "LDR 以 R6 为基址、偏移 0 读取，得到栈顶元素的值。",
      source: "Midterm Fall 2024 (Zhang) · MCQ 2"
    },
    {
      id: "cps2390-mid24-mc-03", unitId: "ch5", category: "instructor",
      stem: "Which of the following instructions can reference a memory location that is #1000 locations from the instruction?",
      options: [
        { id: "a", text: "ADD" },
        { id: "b", text: "LD" },
        { id: "c", text: "STR" },
        { id: "d", text: "LEA" }
      ],
      answer: "c",
      explanation: "STR 使用 6 位偏移看似不够，但基址寄存器可先指向远处，再叠加偏移；ADD/LEA 的偏移范围更小。按答案键选 STR。",
      source: "Midterm Fall 2024 (Zhang) · MCQ 3"
    },
    {
      id: "cps2390-mid24-mc-04", unitId: "ch4", category: "instructor",
      stem: "Each phase of an instruction cycle requires:",
      options: [
        { id: "a", text: "exactly one clock cycle to do its job." },
        { id: "b", text: "at least one clock cycle to do its job." },
        { id: "c", text: "no more than one clock cycle to do its job." },
        { id: "d", text: "between 0 and some finite value n cycles to do its job." }
      ],
      answer: "d",
      explanation: "不同阶段可能花费 0 到多个时钟周期；例如某些指令跳过 EVALUATE ADDRESS。",
      source: "Midterm Fall 2024 (Zhang) · MCQ 4"
    },
    {
      id: "cps2390-mid24-mc-05", unitId: "ch8", category: "instructor",
      stem: "If R4 contains x5000 and the JSRR instruction is stored in x4002, the execution of JSRR R4 causes R7 to be loaded with:",
      options: [
        { id: "a", text: "x5000" },
        { id: "b", text: "x5001" },
        { id: "c", text: "x4003" },
        { id: "d", text: "x4002" }
      ],
      answer: "c",
      explanation: "JSRR 把下一条指令地址 x4003 存入 R7，把 R4 的值装入 PC。",
      source: "Midterm Fall 2024 (Zhang) · MCQ 5"
    },
    {
      id: "cps2390-mid24-mc-06", unitId: "ch9", category: "instructor",
      stem: "In the KBSR, an interrupt signal is generated by the AND of:",
      options: [
        { id: "a", text: "the start and stop bits" },
        { id: "b", text: "the ready bit and the interrupt-enable bit" },
        { id: "c", text: "the ready bit and the start bit" },
        { id: "d", text: "the start bit and the interrupt-enable bit" }
      ],
      answer: "b",
      explanation: "ready（bit15）与中断使能（bit14）同时为 1 才产生中断请求。",
      source: "Midterm Fall 2024 (Zhang) · MCQ 6"
    },
    {
      id: "cps2390-mid24-mc-07", unitId: "ch9", category: "instructor",
      stem: "In a 16-bit address space A[15:0], if A[15:12] = 1111 were allocated to I/O device registers, the number of memory-mapped I/O addresses is:",
      options: [
        { id: "a", text: "8192" },
        { id: "b", text: "4096" },
        { id: "c", text: "1024" },
        { id: "d", text: "2048" }
      ],
      answer: "b",
      explanation: "固定高 4 位为 1111，剩余 12 位自由，共 2^12 = 4096 个地址。",
      source: "Midterm Fall 2024 (Zhang) · MCQ 7"
    },
    {
      id: "cps2390-mid24-mc-08", unitId: "ch9", category: "instructor",
      stem: "If the keyboard hardware writes to KBDR without checking the ready bit of KBSR, the following can happen:",
      options: [
        { id: "a", text: "Everything will work correctly." },
        { id: "b", text: "The program can miss reading characters that were typed." },
        { id: "c", text: "The program will read the same key multiple times." },
        { id: "d", text: "No characters will be entered." }
      ],
      answer: "b",
      explanation: "未检查 ready 就写入/覆盖，可能丢失尚未读取的字符；注意本题问的是硬件写入 KBDR 的情形。",
      source: "Midterm Fall 2024 (Zhang) · MCQ 8"
    },
    {
      id: "cps2390-mid24-mc-09", unitId: "ch7", category: "instructor",
      stem: "An LC-3 instruction ADD R1, R2, #20 produces an error. It will be caught at:",
      options: [
        { id: "a", text: "link time" },
        { id: "b", text: "compile time" },
        { id: "c", text: "assembly time" },
        { id: "d", text: "run time" }
      ],
      answer: "c",
      explanation: "imm5 的范围是 −16..15，#20 超出范围，汇编器在汇编时即可发现。",
      source: "Midterm Fall 2024 (Zhang) · MCQ 9"
    },
    {
      id: "cps2390-mid24-mc-10", unitId: "ch7", category: "instructor",
      stem: "The .STRINGZ pseudo-op translates to a sequence of ASCII codes. The last code in the sequence is:",
      options: [
        { id: "a", text: "the ASCII code for the last character in the string" },
        { id: "b", text: "the ASCII code of the end of text character" },
        { id: "c", text: "x04" },
        { id: "d", text: "x00" }
      ],
      answer: "d",
      explanation: ".STRINGZ 在末尾补 x0000 作为字符串终止符。",
      source: "Midterm Fall 2024 (Zhang) · MCQ 10"
    },

    {
      id: "cps2390-mid24-q03", unitId: "ch7", category: "instructor", type: "short", input: false,
      stem: "符号表题：对以下程序建立符号表。\n\n.ORIG x4000\nST R7, SAVE7\nST R3, SAVE3\nST R2, SAVE2\nAND R2, R2, #0\nTEST TRAP x23\nBRz TEST\nADD R1, R0, #-10\nBRn FINISH\nADD R1, R0, #-15\nNOT R1, R1\nBRn FINISH\nTRAP x25\nFINISH ADD R2, R2, #1\nLD R2, SAVE2\nLD R3, SAVE3\nLD R7, SAVE7\nRET\nSAVE2 .FILL x0000\nSAVE3 .FILL x0000\nSAVE7 .FILL x0000\n.END",
      reference: "TEST = x4004；FINISH = x400C；SAVE2 = x4011；SAVE3 = x4012；SAVE7 = x4013。",
      explanation: "从 x4000 起逐条计数；注意 RET 与 LD 等每条指令占 1 个地址。",
      source: "Midterm Fall 2024 (Zhang) · Q3"
    },
    {
      id: "cps2390-mid24-q04", unitId: "ch6", category: "instructor", type: "short", input: false,
      stem: "程序阅读：程序从 x4000 开始读取 10 个值，用 MASK x8000 与每个值相与，结果非零则计数器加 1，最后写入 x5000。这个程序在做什么？",
      reference: "统计 x4000–x4009 中负数的个数，并把结果存到 x5000。",
      explanation: "掩码 x8000 只保留符号位；结果非零说明该数为负。",
      source: "Midterm Fall 2024 (Zhang) · Q4"
    },
    {
      id: "cps2390-mid24-q05", unitId: "ch3", category: "instructor", type: "short", input: false,
      stem: "逻辑设计题：Y(a,b,c) 在 a、b、c 中 1 的个数为奇数时为 1；Z(a,b) 是 a 与 b 的 XOR。写出 Y、Z 的真值表，并说明如何用 3-to-8 decoder 加 OR 门实现。",
      reference: "Y 在 001、010、100、111 为 1；Z 在 01、10 为 1。把 decoder 对应最小项输出接到 OR 门：Y = Σm(1,2,4,7)，Z = Σm(1,2)（按 a,b,c 顺序）。",
      explanation: "decoder 的每条输出对应一个最小项，OR 这些输出即可得到任意 SOP 函数。",
      source: "Midterm Fall 2024 (Zhang) · Q5"
    },
    {
      id: "cps2390-mid24-q06", unitId: "ch6", category: "instructor", type: "short", input: false,
      stem: "调试题：一个把字符串每个字符加 4 后加密的程序有四处错误：x3000 用了 LEA 但应加载数据地址；x3004 加的是 5 而不是 4；x3008 用了 BRZ 而不是无条件跳转；x3009 用 LDR 而不是 STR。请说明如何修正。",
      reference: "x3000 改为 0010 0000 0000 1010（LD R0, x300B）；x3004 改为加 #4；x3008 改为 0000 1111 1111 1001（BRnzp x3002）；x3009 改为 0111 0100 0100 0000（STR R2, R1, #0）。",
      explanation: "逐条对照机器码与意图：加载地址、加 4、循环回跳、写回目标字符串。",
      source: "Midterm Fall 2024 (Zhang) · Q6"
    },
    {
      id: "cps2390-mid24-q07", unitId: "ch8", category: "instructor", type: "short", input: false,
      stem: "回文题：字符串从 x4000 开始，以 .STRINGZ 存储。程序用两个指针从两端向中间比较，若全部相同则 R5=1，否则 R5=0。请补全 (a)–(e)。",
      reference: "(a) ADD R1, R1, #-1；(b) LDR R4, R1, #0；(c) ADD R0, R0, #1；(d) ADD R1, R1, #-1；(e) BR LOOP（或 BRnzp LOOP）。",
      explanation: "先让 R1 指向最后一个字符，然后左右指针同时向中间移动并比较。",
      source: "Midterm Fall 2024 (Zhang) · Q7"
    },
    {
      id: "cps2390-mid24-q08", unitId: "ch9", category: "instructor", type: "short", input: false,
      stem: "编程题：不断读入一个字符，若是小写字母则转成大写并输出；若是大写字母则直接输出；若不是英文字母则输出错误提示；读到 ESC（x1B）时退出。请写出主要判断逻辑。",
      reference: "用 GETC 读字符；与 −x1B 相加判断 ESC；分别与 'A','Z','a','z' 的负值比较确定范围；小写减 x20 转大写；用 OUT 输出；非法字符用 PUTS 输出错误信息。",
      explanation: "关键是 ASCII 范围判断与大小写相差 x20；循环直到 ESC。",
      source: "Midterm Fall 2024 (Zhang) · Q8"
    }
  ]));
})();
