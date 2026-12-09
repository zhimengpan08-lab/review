(function () {
  "use strict";

  StudyHub.registerCourseData("cps2390", "questions", (StudyHub.courseData.cps2390.questions || []).concat([
    {
      id: "cps2390-fin24-tf-01", unitId: "ch4", category: "instructor",
      stem: "The Processing unit interacts with memory using the Memory Status Register and the Memory Data Register.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "处理单元通过 MAR（Memory Address Register）与 MDR 访存，不存在 Memory Status Register。",
      source: "Final Exam Winter 2024 (Zhang) · T/F 1"
    },
    {
      id: "cps2390-fin24-tf-02", unitId: "ch4", category: "instructor",
      stem: "For the LC-3 ISA, the ADD instruction does not require an EVALUATE ADDRESS phase.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "ADD 的操作数来自寄存器或立即数，不需要计算内存地址。",
      source: "Final Exam Winter 2024 (Zhang) · T/F 2"
    },
    {
      id: "cps2390-fin24-tf-03", unitId: "ch9", category: "instructor",
      stem: "To enable interrupt-driven I/O for the keyboard in the LC-3, bit 15 of the KBSR should be set to 1.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "bit15 是 ready 位，由设备置位；中断使能是 bit14。",
      source: "Final Exam Winter 2024 (Zhang) · T/F 3"
    },
    {
      id: "cps2390-fin24-tf-04", unitId: "ch7", category: "instructor",
      stem: "The data accessed by an assembly language program must be part of the same module that contains the instructions that specify the accesses.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "可用 .EXTERNAL 引用其他模块的符号，链接器负责解析。",
      source: "Final Exam Winter 2024 (Zhang) · T/F 4"
    },
    {
      id: "cps2390-fin24-tf-05", unitId: "ch9", category: "instructor",
      stem: "If bit 15 in the output status register DSR is set to 0, the microprocessor can transfer an ASCII code to display on the monitor.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "DSR[15]=0 表示显示器尚未就绪，不能写入 DDR。",
      source: "Final Exam Winter 2024 (Zhang) · T/F 5"
    },
    {
      id: "cps2390-fin24-tf-06", unitId: "ch9", category: "instructor",
      stem: "The TRAP instruction stores the address of the instruction following the TRAP instruction in R7 before loading the PC with the starting address of the service routine.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "本卷答案键为 T。严格按 LC-3 机制，TRAP 把 PC 与 PSR 压入 supervisor stack；R7 保存返回地址是 JSR 的做法，建议以课件与教材为准理解两者差异。",
      source: "Final Exam Winter 2024 (Zhang) · T/F 6"
    },
    {
      id: "cps2390-fin24-tf-07", unitId: "ch9", category: "instructor",
      stem: "The LC-3 uses special input/output instructions to communicate with I/O devices.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "LC-3 使用 memory-mapped I/O，用 LD/ST 访问设备寄存器，没有专门的 I/O 指令。",
      source: "Final Exam Winter 2024 (Zhang) · T/F 7"
    },
    {
      id: "cps2390-fin24-tf-08", unitId: "ch8", category: "instructor",
      stem: "If R6 is the stack pointer and each element in the stack occupies two memory locations, a push operation on the stack requires that R6 be decremented by 2.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "LC-3 栈向低地址增长；每个元素占 2 个地址时，push 前 R6 减 2。",
      source: "Final Exam Winter 2024 (Zhang) · T/F 8"
    },
    {
      id: "cps2390-fin24-tf-09", unitId: "ch9", category: "instructor",
      stem: "An I/O device can signal the microprocessor when it needs to interact with it. This form of interaction is known as interrupt.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "T",
      explanation: "设备主动发信号请求服务即中断；轮询是 CPU 主动反复查询。",
      source: "Final Exam Winter 2024 (Zhang) · T/F 9"
    },
    {
      id: "cps2390-fin24-tf-10", unitId: "ch8", category: "instructor",
      stem: "The JSR instruction can only jump to a subroutine which is within +511 or -512 locations of the JSR instruction.",
      options: [{ id: "T", text: "正确" }, { id: "F", text: "错误" }],
      answer: "F",
      explanation: "JSR 使用 11 位 PC 相对偏移，范围约为 +1023/−1024；+511/−512 是 9 位偏移（如 LD/BR）的范围。",
      source: "Final Exam Winter 2024 (Zhang) · T/F 10"
    },

    {
      id: "cps2390-fin24-mc-01", unitId: "ch9", category: "instructor",
      stem: "The instruction TRAP x23 at location x4232 causes R7 to be loaded with:",
      options: [
        { id: "a", text: "x4232" },
        { id: "b", text: "x4233" },
        { id: "c", text: "contents of x4232" },
        { id: "d", text: "contents of x4233" }
      ],
      answer: "b",
      explanation: "答案键为 b，即下一条指令地址 x4233。注意：严格按 LC-3 机制，TRAP 用系统栈保存返回地址，不用 R7；本题按试卷答案键作答。",
      source: "Final Exam Winter 2024 (Zhang) · MCQ 1"
    },
    {
      id: "cps2390-fin24-mc-02", unitId: "ch4", category: "instructor",
      stem: "For a memory with a 16-bit address space, the addressability is:",
      options: [
        { id: "a", text: "16 bits" },
        { id: "b", text: "8 bits" },
        { id: "c", text: "2^16 bits" },
        { id: "d", text: "Cannot be determined" }
      ],
      answer: "d",
      explanation: "16 位地址空间只说明有 2^16 个地址；每个地址存多少位（addressability）题目没有给出。",
      source: "Final Exam Winter 2024 (Zhang) · MCQ 2"
    },
    {
      id: "cps2390-fin24-mc-03", unitId: "ch4", category: "instructor",
      stem: "The Decode phase of the Instruction Cycle examines the ________ part of the instruction.",
      options: [
        { id: "a", text: "Immediate (literal) value" },
        { id: "b", text: "Opcode" },
        { id: "c", text: "Offset" },
        { id: "d", text: "Register" }
      ],
      answer: "b",
      explanation: "Decode 阶段解析 opcode，确定要执行的操作与后续阶段。",
      source: "Final Exam Winter 2024 (Zhang) · MCQ 3"
    },
    {
      id: "cps2390-fin24-mc-04", unitId: "ch5", category: "instructor",
      stem: "If memory accesses take 100 times more than register accesses, then an LDR instruction will take ___ machine cycles than a JMP R3 instruction.",
      options: [
        { id: "a", text: "fewer" },
        { id: "b", text: "more" },
        { id: "c", text: "the same number of" },
        { id: "d", text: "cannot be determined from the given information" }
      ],
      answer: "b",
      explanation: "LDR 需要访存取操作数，JMP 只改 PC，不访存；因此 LDR 需要更多周期。",
      source: "Final Exam Winter 2024 (Zhang) · MCQ 4"
    },
    {
      id: "cps2390-fin24-mc-05", unitId: "ch8", category: "instructor",
      stem: "If R4 contains x6000 and the JSRR instruction is stored in x3002, the execution of JSRR R4 causes PC to be loaded with:",
      options: [
        { id: "a", text: "x6000" },
        { id: "b", text: "x6001" },
        { id: "c", text: "x3002" },
        { id: "d", text: "x3003" }
      ],
      answer: "a",
      explanation: "JSRR 把基址寄存器 R4 的内容 x6000 装入 PC，同时把返回地址 x3003 存入 R7。",
      source: "Final Exam Winter 2024 (Zhang) · MCQ 5"
    },
    {
      id: "cps2390-fin24-mc-06", unitId: "ch9", category: "instructor",
      stem: "In the KBSR, an interrupt signal is generated by the AND of:",
      options: [
        { id: "a", text: "the start and stop bits" },
        { id: "b", text: "the ready bit and the interrupt-enable bit" },
        { id: "c", text: "the ready bit and the start bit" },
        { id: "d", text: "the start bit and the interrupt-enable bit" }
      ],
      answer: "b",
      explanation: "ready（bit15）与中断使能（bit14）同时为 1 时，设备才发出中断请求。",
      source: "Final Exam Winter 2024 (Zhang) · MCQ 6"
    },
    {
      id: "cps2390-fin24-mc-07", unitId: "ch9", category: "instructor",
      stem: "In a 16-bit address space A[15:0], if A[15:13] = 111 were allocated to I/O device registers, the number of memory-mapped I/O addresses is:",
      options: [
        { id: "a", text: "8192" },
        { id: "b", text: "4096" },
        { id: "c", text: "1024" },
        { id: "d", text: "2048" }
      ],
      answer: "a",
      explanation: "固定高 3 位为 111，剩余 13 位自由，共 2^13 = 8192 个地址。",
      source: "Final Exam Winter 2024 (Zhang) · MCQ 7"
    },
    {
      id: "cps2390-fin24-mc-08", unitId: "ch9", category: "instructor",
      stem: "If the keyboard hardware reads a character from KBDR without checking the ready bit of KBSR, the following can happen:",
      options: [
        { id: "a", text: "Everything will work correctly." },
        { id: "b", text: "The program can miss reading characters that were typed." },
        { id: "c", text: "The program will read the same key multiple times." },
        { id: "d", text: "No characters will be entered." }
      ],
      answer: "c",
      explanation: "未等 ready 就读取，KBDR 中仍是旧字符，程序会重复读到同一个键。",
      source: "Final Exam Winter 2024 (Zhang) · MCQ 8"
    },
    {
      id: "cps2390-fin24-mc-09", unitId: "ch5", category: "instructor",
      stem: "On execution of the program below, the user inputs two numbers. Why do we need to add the value ASCII (xFFD0) to the numbers before adding them?\n\n.ORIG x3000\nTRAP x23\nLD R2, ASCII\nADD R1, R2, R0\nTRAP x23\nADD R0, R0, R2\nADD R0, R0, R1\nASCII .FILL xFFD0\n.END",
      options: [
        { id: "a", text: "To strip off the ASCII template; xFFD0 is the negative of x0030, the ASCII code for '0'." },
        { id: "b", text: "The program is wrong. It does not add correctly." },
        { id: "c", text: "To convert from hexadecimal to binary." },
        { id: "d", text: "The numbers are in 2's complement form." }
      ],
      answer: "a",
      explanation: "输入的是 ASCII 数字字符，减去 x30 才得到数值；xFFD0 是 −x0030 的补码。",
      source: "Final Exam Winter 2024 (Zhang) · MCQ 9"
    },
    {
      id: "cps2390-fin24-mc-10", unitId: "ch4", category: "instructor",
      stem: "The PC is incremented so that during the next instruction cycle, the next instruction will be processed. This happens during the:",
      options: [
        { id: "a", text: "FETCH phase" },
        { id: "b", text: "DECODE phase" },
        { id: "c", text: "EVAL ADDRESS phase" },
        { id: "d", text: "EXEC phase" }
      ],
      answer: "a",
      explanation: "FETCH 取指令到 IR 后立即递增 PC，使其指向下一条指令。",
      source: "Final Exam Winter 2024 (Zhang) · MCQ 10"
    },

    {
      id: "cps2390-fin24-fill-01", unitId: "ch2", category: "instructor", type: "short",
      stem: "填空题：If we add the 2's complement representation of k to the 2's complement representation of −k, the result will be ________.",
      reference: "all 0's, plus a carry",
      explanation: "k + (−k) = 0；在补码加法中会产生一个向外的进位，低 n 位全为 0。",
      source: "Final Exam Winter 2024 (Zhang) · Fill 1"
    },
    {
      id: "cps2390-fin24-fill-02", unitId: "ch2", category: "instructor", type: "short",
      stem: "填空题：110001 is the 6-bit 2's complement representation for ________.",
      reference: "−15",
      explanation: "最高位 1 表示负数；取反加 1 得 001111 = 15，所以原值是 −15。",
      source: "Final Exam Winter 2024 (Zhang) · Fill 2"
    },
    {
      id: "cps2390-fin24-fill-03", unitId: "ch2", category: "instructor", type: "short",
      stem: "填空题：ADD is an example of ________ operators; AND, NOT are examples of ________ operators.",
      reference: "arithmetic；logical",
      explanation: "ADD 做算术运算；AND/NOT 做按位逻辑运算。",
      source: "Final Exam Winter 2024 (Zhang) · Fill 3"
    },
    {
      id: "cps2390-fin24-fill-04", unitId: "ch4", category: "instructor", type: "short",
      stem: "填空题：The ________ is the mechanism inside a computer that does the arithmetic and logical operations.",
      reference: "ALU (Arithmetic Logic Unit)",
      explanation: "ALU 是处理单元中执行算术与逻辑运算的部件。",
      source: "Final Exam Winter 2024 (Zhang) · Fill 4"
    },
    {
      id: "cps2390-fin24-fill-05", unitId: "ch4", category: "instructor", type: "short",
      stem: "填空题：If 16 bits are used to specify the address space of a memory, the memory has ________ uniquely identifiable locations.",
      reference: "65536（2^16）",
      explanation: "16 位地址可区分 2^16 = 65536 个地址。",
      source: "Final Exam Winter 2024 (Zhang) · Fill 5"
    },
    {
      id: "cps2390-fin24-fill-06", unitId: "ch4", category: "instructor", type: "short",
      stem: "填空题：Memory supplies data and accepts data to/from other devices through the register called ________.",
      reference: "MDR (Memory Data Register)",
      explanation: "MDR 暂存读出或写入内存的数据；MAR 存地址。",
      source: "Final Exam Winter 2024 (Zhang) · Fill 6"
    },
    {
      id: "cps2390-fin24-fill-07", unitId: "ch4", category: "instructor", type: "short",
      stem: "填空题：The size of the quantities normally processed by the ALU is often referred to as the ________ of the computer.",
      reference: "word length",
      explanation: "字长是 ALU 通常一次处理的位数。",
      source: "Final Exam Winter 2024 (Zhang) · Fill 7"
    },
    {
      id: "cps2390-fin24-fill-08", unitId: "ch4", category: "instructor", type: "short",
      stem: "填空题：The Program Counter contains the ________.",
      reference: "address of the next instruction to be processed",
      explanation: "PC 指向下一条待取指令的地址，而非当前指令。",
      source: "Final Exam Winter 2024 (Zhang) · Fill 8"
    },
    {
      id: "cps2390-fin24-fill-09", unitId: "ch5", category: "instructor", type: "short",
      stem: "填空题：For a particular 16-bit ISA, the LDR instruction has the format <Opcode=0110><DR><BaseR><OFFSET>. If there are 4 registers, the number of bits available to specify the offset is ________.",
      reference: "4",
      explanation: "试卷答案键为 4。若按标准 LC-3 的 4 位 opcode、3 位 DR、3 位 BaseR 推算，偏移应为 6 位；本题以试卷给定格式和答案键为准，建议向老师确认这一处。",
      source: "Final Exam Winter 2024 (Zhang) · Fill 9"
    },
    {
      id: "cps2390-fin24-fill-10", unitId: "ch5", category: "instructor", type: "short",
      stem: "填空题：LD, LDR, LDI, LEA, ST, STR, and STI are ________ instructions of the LC-3 ISA.",
      reference: "data movement",
      explanation: "这些指令在寄存器与内存之间移动数据或地址。",
      source: "Final Exam Winter 2024 (Zhang) · Fill 10"
    },

    {
      id: "cps2390-fin24-q04", unitId: "ch7", category: "instructor", type: "short", input: false,
      stem: "符号表题：对以下程序建立符号表。\n\n.ORIG x3000\nST R3, SAVE3\nST R2, SAVE2\nAND R2, R2, #0\nTEST TRAP x23\nBRz TEST\nADD R1, R0, #-10\nBRn FINISH\nADD R1, R0, #-15\nNOT R1, R1\nBRn FINISH\nTRAP x25\nFINISH ADD R2, R2, #1\nTRAP x25\nSAVE2 .FILL x0000\nSAVE3 .FILL x0000\n.END",
      reference: "TEST = x3003；FINISH = x300B；SAVE2 = x300D；SAVE3 = x300E。注意每条指令占 1 个地址，按出现顺序递增。",
      explanation: "从 x3000 起逐条计数：ST、ST、AND 后 TEST 在 x3003；后续到 FINISH 为 x300B；数据 SAVE2 在 x300D，SAVE3 在 x300E。",
      source: "Final Exam Winter 2024 (Zhang) · Q4"
    },
    {
      id: "cps2390-fin24-q05", unitId: "ch3", category: "instructor", type: "short", input: false,
      image: "assets/questions/cps2390-fin24-q05.png",
      stem: "电路题：一个带 select 线 S 的存储单元。当 S = 0 时，输出 Z 与输入 A 有什么关系？当 S = 1 时，Z 又是什么？",
      reference: "S = 0 时 Z = A（透明）；S = 1 时 Z 保持之前的值（存储）。",
      explanation: "这是电平敏感的 D latch：使能时跟随输入，禁止时保持上一次状态。",
      source: "Final Exam Winter 2024 (Zhang) · Q5"
    },
    {
      id: "cps2390-fin24-q06", unitId: "ch3", category: "instructor", type: "short", input: false,
      image: "assets/questions/cps2390-fin24-q06.png",
      stem: "比较器题：设计 1 位比较器，输入 A、B，输出 G（A>B）、E（A=B）、L（A<B）。写出真值表并给出 G、E、L 的表达式。",
      reference: "真值表：00→G0 E1 L0；01→G0 E0 L1；10→G1 E0 L0；11→G0 E1 L0。表达式：G = A·B'；E = A·B + A'·B'；L = A'·B。",
      explanation: "逐行比较 A 与 B；E 可用 XNOR 实现，G 与 L 分别是两种不等情形。",
      source: "Final Exam Winter 2024 (Zhang) · Q6"
    },
    {
      id: "cps2390-fin24-q07", unitId: "ch6", category: "instructor", type: "short", input: false,
      stem: "程序阅读：内存 x5000–x5FFF 存放 16 位补码整数。程序从 x5000 开始逐个读取，用 AND 与 1 测试最低位，最低位为 1 时计数器加 1，最后把计数写入 x6000。这个程序在做什么？",
      reference: "统计 x5000–x5FFF 中奇数的个数，并把结果存到 x6000。",
      explanation: "最低位为 1 即奇数；循环长度 x1000，计数器 R3，结果通过 STI 写入 x6000。",
      source: "Final Exam Winter 2024 (Zhang) · Q7"
    },
    {
      id: "cps2390-fin24-q08", unitId: "ch6", category: "instructor", type: "short", input: false,
      stem: "程序阅读：DATA 中为 x1234，R0 预先存放一个位数。程序循环把 1 左移 R0 位，与 DATA 相与，按位累加，最后写入 RESULT。用不超过 20 个词说明它做了什么。",
      reference: "It right-shifts DATA by R0 bits and stores the result in x4000 / 把 DATA 右移 R0 位后保存到 x4000。",
      explanation: "R2 枚举结果位的位置，R3 = R2 左移 R0 位用于测试 DATA 的第 R0+i 位；该位为 1 时把 R6 的第 i 位置 1。最终 R6 即 DATA >> R0。",
      source: "Final Exam Winter 2024 (Zhang) · Q8"
    },
    {
      id: "cps2390-fin24-q09", unitId: "ch8", category: "instructor", type: "short", input: false,
      stem: "程序阅读：DATA 中预先放好 10 个数。程序用 SUB1 比较相邻两数，若前者大于后者则调用 SUB2 交换，外层与内层循环反复扫描。程序最终对 DATA 做了什么？",
      reference: "把 DATA 中的 10 个数按升序排列（bubble sort）。",
      explanation: "相邻比较与交换是冒泡排序；外层控制趟数，内层把较大值逐步推到后面。",
      source: "Final Exam Winter 2024 (Zhang) · Q9"
    },
    {
      id: "cps2390-fin24-q10", unitId: "ch6", category: "instructor", type: "short", input: false,
      stem: "程序阅读：内存 A 中存放一个大于 2 且小于 32768 的整数。程序用 MOD 子程序从 2 开始逐个试除，若能整除则跳转 STORE0，否则递增除数；若试到 A−1 仍未整除则 STORE1 使计数加 1。程序在判断什么？",
      reference: "判断 A 是否为素数；是素数则在 RESULT 存 1，否则存 0。",
      explanation: "从 2 到 A−1 试除，没有任何因子则为素数。",
      source: "Final Exam Winter 2024 (Zhang) · Q10"
    },
    {
      id: "cps2390-fin24-q11", unitId: "ch8", category: "instructor", type: "short", input: false,
      stem: "32 位加法题：程序把两个 32 位数分别存在 NUM1/NUM2 的低 16 位与高 16 位，先加低 16 位，再调用子程序 X 求进位，最后加高 16 位。请补全 (a)–(g) 处的指令或操作数。",
      reference: "(a) JSR X；(b) LDR R1, R3, #1；(c) LDR R2, R4, #1；(d) STR R0, R5, #1；(e) BRn LABEL；(f) BRn ADDING；(g) ADD R2, R2, #0。",
      explanation: "低 16 位相加后调用 X 计算进位；高 16 位相加时把进位 R6 一并加入。X 通过符号位判断是否产生进位。",
      source: "Final Exam Winter 2024 (Zhang) · Q11"
    }
  ]));
})();
