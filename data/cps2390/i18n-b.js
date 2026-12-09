(function () {
  "use strict";

  const pack = {
    "cps2390-mid24-tf-01": {
      zh: {
        stem: "如果用 16 位来表示数字，那么采用无符号整数表示所能表示的不同数值个数，多于采用有符号整数表示。",
        options: { T: "正确", F: "错误" },
        explanation: "16 位无论有无符号都只有 2^16 种位模式；无符号只是把范围移到 0..65535，并不增加可表示的不同数值个数。"
      }
    },
    "cps2390-mid24-tf-02": {
      zh: {
        stem: "如果把一个数的 two's complement 表示与自身相加，且符号位没有改变，那么结果就等于把原数左移一位并在右端补 0。",
        options: { T: "正确", F: "错误" },
        explanation: "补码左移一位等价于乘 2；只要符号位不变即未溢出，结果与加自身相同。"
      }
    },
    "cps2390-mid24-tf-03": {
      zh: {
        stem: "一个逻辑电路要作为存储元件工作，必须把输出反馈到输入端。",
        options: { T: "正确", F: "错误" },
        explanation: "反馈让电路保持状态；没有反馈的组合逻辑无法记忆。"
      }
    },
    "cps2390-mid24-tf-04": {
      zh: {
        stem: "3:8 decoder 的 8 个输出中不可能有 2 个同时有效。",
        options: { T: "正确", F: "错误" },
        explanation: "decoder 是 one-hot：每个输入组合只选通一条输出。"
      }
    },
    "cps2390-mid24-tf-05": {
      zh: {
        stem: "如果某存储器的 addressability 为 16 位，那么需要 4 位来指定地址空间。",
        options: { T: "正确", F: "错误" },
        explanation: "addressability 是每个地址的位数，与地址位数无关；地址空间大小取决于地址线数量。"
      }
    },
    "cps2390-mid24-tf-06": {
      zh: {
        stem: "处理单元使用 MAR（Memory Address Register）和 MDR（Memory Data Register）与存储器交互。",
        options: { T: "正确", F: "错误" },
        explanation: "MAR 提供地址，MDR 暂存数据；这是处理单元与内存之间的接口。"
      }
    },
    "cps2390-mid24-tf-07": {
      zh: {
        stem: "有可能存在没有任何形式输入或输出设备的计算机。",
        options: { T: "正确", F: "错误" },
        explanation: "没有输入无法给程序与数据，没有输出结果无法使用；I/O 是计算机系统的必要组成。"
      }
    },
    "cps2390-mid24-tf-08": {
      zh: {
        stem: "对于 LC-3 ISA，LD 指令不需要 EVALUATE ADDRESS 阶段。",
        options: { T: "正确", F: "错误" },
        explanation: "LD 使用 PC 相对寻址，需要先计算有效地址，因此需要 EVALUATE ADDRESS。"
      }
    },
    "cps2390-mid24-tf-09": {
      zh: {
        stem: "在两遍扫描汇编器的第二遍中会创建部分符号表条目。",
        options: { T: "正确", F: "错误" },
        explanation: "符号表在第一遍扫描建立；第二遍只使用它来解析地址。"
      }
    },
    "cps2390-mid24-tf-10": {
      zh: {
        stem: "一个 opcode 所需的操作数个数取决于该 opcode。",
        options: { T: "正确", F: "错误" },
        explanation: "不同 opcode 的指令格式不同，所需操作数个数也不同。"
      }
    },
    "cps2390-mid24-tf-11": {
      zh: {
        stem: ".ORIG 伪指令在汇编过程中把 PC 设为其初始值。",
        options: { T: "正确", F: "错误" },
        explanation: ".ORIG 告诉汇编器把代码放到哪个地址，设置的是 location counter，不是运行时 PC。"
      }
    },
    "cps2390-mid24-tf-12": {
      zh: {
        stem: "要在 LC-3 中为键盘启用 interrupt 驱动的 I/O，应把 KBDR 的 bit 14 置为 1。",
        options: { T: "正确", F: "错误" },
        explanation: "中断使能位在 KBSR 的 bit14，不在 KBDR；KBDR 只存字符编码。"
      }
    },
    "cps2390-mid24-tf-13": {
      zh: {
        stem: "在 LC-3 汇编语言中，所有 opcode 都应对齐，以便更容易阅读。",
        options: { T: "正确", F: "错误" },
        explanation: "本卷答案键为 T；把 opcode、操作数、注释分列对齐是汇编代码的常见书写规范，便于阅读与查错。"
      }
    },
    "cps2390-mid24-tf-14": {
      zh: {
        stem: "汇编语言程序所访问的数据，必须与指定这些访问的指令属于同一个模块。",
        options: { T: "正确", F: "错误" },
        explanation: "可用 .EXTERNAL 声明其他模块的符号，数据与指令不必在同一模块。"
      }
    },
    "cps2390-mid24-tf-15": {
      zh: {
        stem: "在 LC-3 中，若显示状态寄存器 DSR 的 bit 15 被置为 0，则 CPU 可以把一个 ASCII 码传送给显示器显示。",
        options: { T: "正确", F: "错误" },
        explanation: "DSR[15]=0 表示未就绪，CPU 必须继续等待。"
      }
    },
    "cps2390-mid24-tf-16": {
      zh: {
        stem: "TRAP 指令先把紧随 TRAP 指令之后的那条指令的地址存入 R0，再把 ISR 例程的起始地址装入 PC。",
        options: { T: "正确", F: "错误" },
        explanation: "TRAP 不把返回地址放 R0；返回地址由系统栈保存，JSR 才用 R7。"
      }
    },
    "cps2390-mid24-tf-17": {
      zh: {
        stem: "LC-3 使用专门的输入/输出指令与 I/O 设备通信。",
        options: { T: "正确", F: "错误" },
        explanation: "LC-3 采用 memory-mapped I/O，用普通 LD/ST 访问设备寄存器。"
      }
    },
    "cps2390-mid24-tf-18": {
      zh: {
        stem: "如果 R6 是 stack pointer，且栈中每个元素占两个存储单元，那么对栈执行一次 push 操作需要把 R6 加 2。",
        options: { T: "正确", F: "错误" },
        explanation: "LC-3 栈向低地址增长，push 应让 R6 减 2，而不是加 2。"
      }
    },
    "cps2390-mid24-tf-19": {
      zh: {
        stem: "LC-3 的 JSR 指令可以跳转到存储空间中任意位置的子程序。",
        options: { T: "正确", F: "错误" },
        explanation: "JSR 只有 11 位 PC 相对偏移，范围约 ±1K 字；要跳到任意地址需用 JSRR。"
      }
    },

    "cps2390-mid24-mc-01": {
      zh: {
        stem: "位于 x4200 的指令 TRAP x21 会使 R7 被装入：",
        options: {
          a: "x4200",
          b: "x4200 的内容",
          c: "x4201",
          d: "x4201 的内容"
        },
        explanation: "答案键为 c，即下一条指令地址 x4201。严格按 LC-3 机制，TRAP 的返回地址压系统栈而非 R7；本题按试卷答案键作答。"
      }
    },
    "cps2390-mid24-mc-02": {
      zh: {
        stem: "R6 是 stack pointer。执行以下操作后 R0 的内容是什么：\nLDR R0, R6, #0",
        options: {
          a: "栈指针（stack pointer）",
          b: "栈顶的值",
          c: "栈底的值",
          d: "0"
        },
        explanation: "LDR 以 R6 为基址、偏移 0 读取，得到栈顶元素的值。"
      }
    },
    "cps2390-mid24-mc-03": {
      zh: {
        stem: "下列哪条指令可以引用与该指令相距 #1000 个存储单元的存储位置？",
        options: {
          a: "ADD",
          b: "LD",
          c: "STR",
          d: "LEA"
        },
        explanation: "STR 使用 6 位偏移看似不够，但基址寄存器可先指向远处，再叠加偏移；ADD/LEA 的偏移范围更小。按答案键选 STR。"
      }
    },
    "cps2390-mid24-mc-04": {
      zh: {
        stem: "指令周期的每个阶段都需要：",
        options: {
          a: "恰好一个时钟周期来完成其工作。",
          b: "至少一个时钟周期来完成其工作。",
          c: "不超过一个时钟周期来完成其工作。",
          d: "0 到某个有限值 n 个时钟周期来完成其工作。"
        },
        explanation: "不同阶段可能花费 0 到多个时钟周期；例如某些指令跳过 EVALUATE ADDRESS。"
      }
    },
    "cps2390-mid24-mc-05": {
      zh: {
        stem: "如果 R4 的内容为 x5000，且 JSRR 指令存放在 x4002，那么执行 JSRR R4 会使 R7 被装入：",
        options: {
          a: "x5000",
          b: "x5001",
          c: "x4003",
          d: "x4002"
        },
        explanation: "JSRR 把下一条指令地址 x4003 存入 R7，把 R4 的值装入 PC。"
      }
    },
    "cps2390-mid24-mc-06": {
      zh: {
        stem: "在 KBSR 中，interrupt 信号由以下两者的 AND 产生：",
        options: {
          a: "起始位与停止位",
          b: "ready 位与中断使能位（interrupt-enable bit）",
          c: "ready 位与起始位",
          d: "起始位与中断使能位（interrupt-enable bit）"
        },
        explanation: "ready（bit15）与中断使能（bit14）同时为 1 才产生中断请求。"
      }
    },
    "cps2390-mid24-mc-07": {
      zh: {
        stem: "在 16 位地址空间 A[15:0] 中，如果把 A[15:12] = 1111 分配给 I/O 设备寄存器，则 memory-mapped I/O 地址的数量为：",
        options: {
          a: "8192",
          b: "4096",
          c: "1024",
          d: "2048"
        },
        explanation: "固定高 4 位为 1111，剩余 12 位自由，共 2^12 = 4096 个地址。"
      }
    },
    "cps2390-mid24-mc-08": {
      zh: {
        stem: "如果键盘硬件在写入 KBDR 时不检查 KBSR 的 ready 位，则可能发生以下情况：",
        options: {
          a: "一切都会正常工作。",
          b: "程序可能漏读已经键入的字符。",
          c: "程序会把同一个按键读取多次。",
          d: "不会有任何字符被输入。"
        },
        explanation: "未检查 ready 就写入/覆盖，可能丢失尚未读取的字符；注意本题问的是硬件写入 KBDR 的情形。"
      }
    },
    "cps2390-mid24-mc-09": {
      zh: {
        stem: "LC-3 指令 ADD R1, R2, #20 会产生错误，该错误会在以下哪个阶段被发现：",
        options: {
          a: "链接时（link time）",
          b: "编译时（compile time）",
          c: "汇编时（assembly time）",
          d: "运行时（run time）"
        },
        explanation: "imm5 的范围是 −16..15，#20 超出范围，汇编器在汇编时即可发现。"
      }
    },
    "cps2390-mid24-mc-10": {
      zh: {
        stem: ".STRINGZ 伪指令会被翻译成一串 ASCII 码。该序列中的最后一个码是：",
        options: {
          a: "字符串中最后一个字符的 ASCII 码",
          b: "文本结束字符（end of text）的 ASCII 码",
          c: "x04",
          d: "x00"
        },
        explanation: ".STRINGZ 在末尾补 x0000 作为字符串终止符。"
      }
    },

    "cps2390-mid24-q03": {
      en: {
        stem: "Symbol table problem: build the symbol table for the following program.\n\n.ORIG x4000\nST R7, SAVE7\nST R3, SAVE3\nST R2, SAVE2\nAND R2, R2, #0\nTEST TRAP x23\nBRz TEST\nADD R1, R0, #-10\nBRn FINISH\nADD R1, R0, #-15\nNOT R1, R1\nBRn FINISH\nTRAP x25\nFINISH ADD R2, R2, #1\nLD R2, SAVE2\nLD R3, SAVE3\nLD R7, SAVE7\nRET\nSAVE2 .FILL x0000\nSAVE3 .FILL x0000\nSAVE7 .FILL x0000\n.END",
        reference: "TEST = x4004; FINISH = x400C; SAVE2 = x4011; SAVE3 = x4012; SAVE7 = x4013.",
        explanation: "Count the instructions one by one starting from x4000; note that each instruction such as RET and LD occupies exactly one address."
      }
    },
    "cps2390-mid24-q04": {
      en: {
        stem: "Program reading: starting at x4000 the program reads 10 values, ANDs each value with MASK x8000, increments a counter when the result is non-zero, and finally writes the count to x5000. What does this program do?",
        reference: "It counts how many of the values at x4000–x4009 are negative and stores the count at x5000.",
        explanation: "The mask x8000 keeps only the sign bit; a non-zero result means the number is negative."
      }
    },
    "cps2390-mid24-q05": {
      en: {
        stem: "Logic design: Y(a,b,c) is 1 when the number of 1s among a, b, c is odd; Z(a,b) is a XOR b. Write the truth tables of Y and Z, and explain how to implement them with a 3-to-8 decoder plus OR gates.",
        reference: "Y is 1 for 001, 010, 100, 111; Z is 1 for 01, 10. Connect the decoder outputs for the corresponding minterms to an OR gate: Y = Σm(1,2,4,7), Z = Σm(1,2) (in the order a,b,c).",
        explanation: "Each decoder output corresponds to one minterm; ORing those outputs yields any SOP function."
      }
    },
    "cps2390-mid24-q06": {
      en: {
        stem: "Debugging: a program that encrypts a string by adding 4 to each character has four errors: at x3000 it uses LEA but should load the data address; at x3004 it adds 5 instead of 4; at x3008 it uses BRZ instead of an unconditional branch; at x3009 it uses LDR instead of STR. Explain how to fix them.",
        reference: "Change x3000 to 0010 0000 0000 1010 (LD R0, x300B); change x3004 to add #4; change x3008 to 0000 1111 1111 1001 (BRnzp x3002); change x3009 to 0111 0100 0100 0000 (STR R2, R1, #0).",
        explanation: "Compare each machine code with the intent: load the address, add 4, branch back in the loop, and store back to the target string."
      }
    },
    "cps2390-mid24-q07": {
      en: {
        stem: "Palindrome problem: the string starts at x4000 and is stored with .STRINGZ. The program uses two pointers to compare characters from both ends toward the middle; R5=1 if all characters match, otherwise R5=0. Complete blanks (a)–(e).",
        reference: "(a) ADD R1, R1, #-1; (b) LDR R4, R1, #0; (c) ADD R0, R0, #1; (d) ADD R1, R1, #-1; (e) BR LOOP (or BRnzp LOOP).",
        explanation: "First make R1 point to the last character, then move the left and right pointers toward the middle while comparing."
      }
    },
    "cps2390-mid24-q08": {
      en: {
        stem: "Programming: repeatedly read a character; if it is a lowercase letter, convert it to uppercase and output it; if it is an uppercase letter, output it directly; if it is not an English letter, output an error message; exit when ESC (x1B) is read. Write the main decision logic.",
        reference: "Use GETC to read a character; add −x1B to test for ESC; compare with the negated values of 'A', 'Z', 'a', 'z' to determine the range; subtract x20 from a lowercase letter to make it uppercase; use OUT to output; for illegal characters use PUTS to print the error message.",
        explanation: "The key is the ASCII range test and the x20 difference between uppercase and lowercase; loop until ESC."
      }
    },

    "cps2390-mid17-tf-01": {
      zh: {
        stem: "为 Mac 编写的汇编语言程序在按 Mac 的 ISA 汇编后可以在 Mac 上运行；同样，按 PC 的 ISA 汇编后它们也能在 PC 上执行。",
        options: { T: "正确", F: "错误" },
        explanation: "汇编语言与具体 ISA 绑定；为 Mac ISA 汇编的程序不能直接在 PC 上运行，必须针对 PC 的 ISA 重新编写/汇编。"
      }
    },
    "cps2390-mid17-tf-02": {
      zh: {
        stem: "在 LC-3 中，1111111111111111 是负数所能表示的最大 two's complement 编码。",
        options: { T: "正确", F: "错误" },
        explanation: "16 位全 1 表示 −1，是最大的负整数；最小的负数是 1000…0000（−32768）。"
      }
    },
    "cps2390-mid17-tf-03": {
      zh: {
        stem: "锁存器（latch）的两个输出始终互为反相。",
        options: { T: "正确", F: "错误" },
        explanation: "基本 RS latch 的 Q 与 Q' 在设计上互为反相；不稳定状态除外。"
      }
    },
    "cps2390-mid17-tf-04": {
      zh: {
        stem: "所有 8 位地址空间都是按字节编址的。",
        options: { T: "正确", F: "错误" },
        explanation: "地址空间位数不决定 addressability；8 位地址空间也可以按字寻址。"
      }
    },
    "cps2390-mid17-tf-05": {
      zh: {
        stem: "每个 ASCII 码都对应键盘上的一个按键，并能在显示器屏幕上产生一个字符。",
        options: { T: "正确", F: "错误" },
        explanation: "ASCII 还包含控制字符（如换行、响铃），并不都有对应可打印字符或按键。"
      }
    },
    "cps2390-mid17-tf-06": {
      zh: {
        stem: "在 LC-3 中，JSR 指令可以跳转到 x0000 到 xFFFF 之间的任意存储位置。",
        options: { T: "正确", F: "错误" },
        explanation: "JSR 的 11 位偏移只能覆盖约 ±1K 字；JSRR 才可跳转到寄存器中的任意地址。"
      }
    },
    "cps2390-mid17-tf-07": {
      zh: {
        stem: "对于 LC-3 ISA，LDR 指令需要一个 Execute 阶段。",
        options: { T: "正确", F: "错误" },
        explanation: "本卷答案键为 F；LDR 需要 EVALUATE ADDRESS 计算基址加偏移，但按该课程划分没有独立的 EXECUTE 阶段。以课件阶段定义为准。"
      }
    },
    "cps2390-mid17-tf-08": {
      zh: {
        stem: "8:3 encoder 的 8 个输入中可能有 3 个同时有效。",
        options: { T: "正确", F: "错误" },
        explanation: "普通 encoder 通常假定只有一个输入有效，但硬件上多个输入可以同时为 1；优先级 encoder 会输出最高优先级输入。"
      }
    },
    "cps2390-mid17-tf-09": {
      zh: {
        stem: "在 LC-3 中，按下键盘上的某个键时，KBDR 保存的是该键的 two's complement 表示。",
        options: { T: "正确", F: "错误" },
        explanation: "KBDR 保存的是按键的 ASCII 编码，不是补码数值。"
      }
    },
    "cps2390-mid17-tf-10": {
      zh: {
        stem: "某计算机有 16 位地址空间 A[15:0]。如果把所有 A[15:14]=11 的地址都分配给 I/O 设备寄存器，那么实际可按字寻址的存储单元最多为 2^14 个。",
        options: { T: "正确", F: "错误" },
        explanation: "高 2 位为 11 只占 1/4 地址空间；剩余 00、01、10 三组，共 3×2^14 个地址可用于内存。"
      }
    },
    "cps2390-mid17-tf-11": {
      zh: {
        stem: "如果用 HALT 指令停止了指令周期，就不能再用任何其他指令重新启动它。",
        options: { T: "正确", F: "错误" },
        explanation: "HALT 清除 MCR 的时钟使能位，机器停止；普通指令无法重新启动时钟。"
      }
    },
    "cps2390-mid17-tf-12": {
      zh: {
        stem: "要在 LC-3 中为键盘启用 interrupt 驱动的 I/O，应把 KBSR 的 bit 15 置为 1。",
        options: { T: "正确", F: "错误" },
        explanation: "bit15 是 ready 位；中断使能位是 bit14。"
      }
    },
    "cps2390-mid17-tf-13": {
      zh: {
        stem: ".END 伪指令会被翻译成 halt opcode，它会停止程序的执行。",
        options: { T: "正确", F: "错误" },
        explanation: ".END 只告诉汇编器结束处理，不生成 HALT；运行时停止用 TRAP x25。"
      }
    },
    "cps2390-mid17-tf-14": {
      zh: {
        stem: "指令周期的 EXECUTE 阶段伴随着对 interrupt 信号的检测。",
        options: { T: "正确", F: "错误" },
        explanation: "中断在指令边界检测；本课程试卷把检测点归在 STORE RESULT 阶段，而不是 EXECUTE。两种说法都强调不会打断当前指令。"
      }
    },
    "cps2390-mid17-tf-15": {
      zh: {
        stem: "Location Counter 是一种用于翻译汇编语言程序、但不用于执行该程序的“设备”。",
        options: { T: "正确", F: "错误" },
        explanation: "location counter 是汇编器内部状态，用于分配地址；运行时不存在这个“设备”。"
      }
    },
    "cps2390-mid17-tf-16": {
      zh: {
        stem: "设备寄存器保存的要么是在 I/O 设备与计算机之间传输的数据，要么是关于该 I/O 设备的信息。",
        options: { T: "正确", F: "错误" },
        explanation: "数据寄存器存传输数据，控制/状态寄存器存设备信息。"
      }
    },
    "cps2390-mid17-tf-17": {
      zh: {
        stem: "I/O 设备可以在需要与微处理器交互时向其发出信号。这种交互方式称为 polling。",
        options: { T: "正确", F: "错误" },
        explanation: "设备主动发信号是 interrupt；polling 是 CPU 反复查询状态。"
      }
    },
    "cps2390-mid17-tf-18": {
      zh: {
        stem: "在 LC-3 中，通过 TRAP 指令调用 HALT 子程序来停止时钟。",
        options: { T: "正确", F: "错误" },
        explanation: "HALT 即 TRAP x25，服务例程清除 MCR 的时钟使能位。"
      }
    },
    "cps2390-mid17-tf-19": {
      zh: {
        stem: "JSR 指令与 TRAP 指令的功能完全相同。",
        options: { T: "正确", F: "错误" },
        explanation: "两者都转移控制并保存返回地址，但 JSR 是普通子程序调用（R7），TRAP 进入 OS 服务例程（系统栈、向量表、特权切换）。"
      }
    },
    "cps2390-mid17-tf-20": {
      zh: {
        stem: "在服务例程中不保存 R7 的内容就修改它是有问题的，因为这会破坏返回发起程序的链接。",
        options: { T: "正确", F: "错误" },
        explanation: "R7 保存 JSR 的返回地址；服务例程若改 R7 又不保存，RET 就无法回到调用者。"
      }
    },

    "cps2390-mid17-mc-01": {
      zh: {
        stem: "哪条指令执行的功能与 JMP 完全相同？",
        options: {
          a: "BRnz",
          b: "BRnp",
          c: "BRnzp",
          d: "以上都不是"
        },
        explanation: "BRnzp 是无条件分支，但目标由 PC 相对偏移给出；JMP 的目标来自寄存器，二者并不完全相同，所以选 none。"
      }
    },
    "cps2390-mid17-mc-02": {
      zh: {
        stem: "电路 A 是 1 位加法器；电路 B 是 1 位乘法器。下列哪项说法正确？",
        options: {
          a: "电路 A 的门数比电路 B 多",
          b: "电路 B 的门数比电路 A 多",
          c: "电路 A 与电路 B 的门数相同",
          d: "两种电路都无法用门电路实现"
        },
        explanation: "1 位全加器需要 XOR、AND、OR 等更多门；1 位乘法只是一个 AND 门。"
      }
    },
    "cps2390-mid17-mc-03": {
      zh: {
        stem: "若 m 是 2 的幂，则 m 路输入的 multiplexer 所需的 select 线数目为：",
        options: {
          a: "m",
          b: "2^m",
          c: "log2(m)",
          d: "2*m"
        },
        explanation: "m 路输入需要 log2(m) 条 select 线来编码选择。"
      }
    },
    "cps2390-mid17-mc-04": {
      zh: {
        stem: "在下列电路中，包含存储功能的是：",
        options: {
          a: "RS 锁存器（RS Latch）",
          b: "multiplexer（mux）",
          c: "NAND 门",
          d: "decoder（译码器）"
        },
        explanation: "RS latch 有反馈，可以保持状态；mux、NAND、decoder 都是组合逻辑。"
      }
    },
    "cps2390-mid17-mc-05": {
      zh: {
        stem: "如果 R3 的内容为 x5000，且 JSRR 指令存放在 x4000，那么执行 JSRR R3 后 PC 的值为：",
        options: {
          a: "x4000",
          b: "存储单元 x5000 的内容",
          c: "x5000",
          d: "存储单元 x4000 的内容"
        },
        explanation: "JSRR 把基址寄存器 R3 的内容 x5000 装入 PC。"
      }
    },
    "cps2390-mid17-mc-06": {
      zh: {
        stem: "控制类指令在以下哪个阶段改变 PC 的值：",
        options: {
          a: "FETCH 阶段",
          b: "EVALUATE ADDRESS 阶段",
          c: "EXECUTE 阶段",
          d: "DECODE 阶段"
        },
        explanation: "分支/跳转在 EXECUTE 阶段把新地址写入 PC。"
      }
    },
    "cps2390-mid17-mc-07": {
      zh: {
        stem: "下列哪条指令需要 EVALUATE ADDRESS 阶段？",
        options: {
          a: "ADD",
          b: "LDR",
          c: "NOT",
          d: "JMP"
        },
        explanation: "LDR 必须计算 base+offset 的有效地址；ADD/NOT 只操作寄存器，JMP 直接使用寄存器内容。"
      }
    },
    "cps2390-mid17-mc-08": {
      zh: {
        stem: "对 interrupt 信号的检测通常在指令周期的哪个阶段进行？",
        options: {
          a: "DECODE",
          b: "OPERAND EVALUATION",
          c: "EXECUTE",
          d: "STORE RESULT"
        },
        explanation: "本卷答案键为 STORE RESULT；等价地说是在指令边界检测，确保当前指令完整执行后再处理中断。"
      }
    },
    "cps2390-mid17-mc-09": {
      zh: {
        stem: "为了处理指令 LD R1, A：",
        options: {
          a: "标号 A 对应的位置必须出现在程序中 LD 指令之前",
          b: "标号 A 对应的位置可以出现在程序中的任何地方",
          c: "只要存在 .EXTERNAL A 伪指令，A 就可以不出现在该程序中",
          d: "b 和 c 都正确"
        },
        explanation: "符号可后向定义（第一遍建表），也可通过 .EXTERNAL 由其他模块提供。"
      }
    },
    "cps2390-mid17-mc-10": {
      zh: {
        stem: "在指令周期的以下哪个阶段，存储器一定会被访问：",
        options: {
          a: "EVALUATE ADDRESS",
          b: "DECODE",
          c: "FETCH",
          d: "EXECUTE"
        },
        explanation: "每条指令都必须先从内存取指，所以 FETCH 一定访存。"
      }
    },

    "cps2390-mid17-p1": {
      en: {
        stem: "Program reading: the program starts at ASCII=x0041, outputs one character and then increments it by 1 each time, and stops just before reaching x004A. What will it output?",
        reference: "ABCDEFGHI (x41 through x49, 9 characters in total).",
        explanation: "The loop condition adds R0 to −x4A and stops when the sum is 0; therefore the 'J' at x4A is not output."
      }
    },
    "cps2390-mid17-p2": {
      en: {
        stem: "Program reading: the program shifts the value at x4000 left 8 times and then compares it with xFF00; it sets R5=1 if the high 8 bits equal the low 8 bits, otherwise R5=0. What is it checking?",
        reference: "It checks whether the high 8 bits and the low 8 bits of the value at x4000 are the same.",
        explanation: "Shifting left 8 times moves the low 8 bits into the high positions; comparing with the mask xFF00 then tells whether the two halves are equal."
      }
    },
    "cps2390-mid17-p3": {
      en: {
        stem: "Fill-in: the program should output ABCFGH. It first outputs the string ABC, then outputs each character after adding 5 to it. Complete blanks (a)–(d).",
        reference: "(a) ADD R1, R1, #1; (b) TRAP x25; (c) ADD R0, R0, #5; (d) BRzp K.",
        explanation: "The first part outputs characters one by one until 0; the second part adds 5 to each character and writes DDR after waiting for DSR to be ready."
      }
    },
    "cps2390-mid17-p4": {
      en: {
        stem: "Fill-in: the program prompts the user to enter a name, stops after reading Enter (x0A), and outputs \"Hello, name\". Complete blanks (a)–(d).",
        reference: "(a) LD R3, NEGENTER; (b) STR R0, R1, #0; (c) ADD R1, R1, #1; (d) STR R2, R1, #0 (R2 is 0 at that point).",
        explanation: "First move the pointer to the end of the HELLO string; then loop reading characters and storing them, and write 0 to terminate after Enter is read."
      }
    },
    "cps2390-mid17-p5": {
      en: {
        stem: "Programming: check whether the value at x4000 is a valid ASCII code (0–127); if so, output that character, otherwise output nothing. Write the main logic.",
        reference: "LDI R0, x4000; if R0 < 0, terminate; add −127 and if the result is > 0, terminate; otherwise output with OUT, then HALT.",
        explanation: "The valid ASCII range is 0–127; testing for a negative value and comparing with −127 covers both ends."
      }
    }
  };

  const data = StudyHub.courseData.cps2390;
  data.i18n = Object.assign(data.i18n || {}, pack);
})();
