(function () {
  "use strict";

  const pack = {
    "cps2390-sim-01": {
      en: {
        stem: "In a stored-program computer, where are programs and data typically stored?",
        options: {
          a: "Only in CPU registers",
          b: "In the same memory, accessed by the CPU via addresses",
          c: "Programs on disk, data only in memory",
          d: "Executed directly by input devices"
        },
        explanation: "The core idea of the stored-program model is that both programs and data are stored in binary form in the same memory, and addresses distinguish what is being accessed."
      }
    },
    "cps2390-sim-02": {
      en: {
        stem: "The range of a 16-bit two's complement integer is:",
        options: {
          a: "0 to 65535",
          b: "−32768 to 32767",
          c: "−32767 to 32767",
          d: "−65536 to 65535"
        },
        explanation: "An n-bit two's complement range is −2^(n−1) to 2^(n−1)−1; with n = 16 that is −32768 to 32767."
      }
    },
    "cps2390-sim-03": {
      en: {
        stem: "What is −15 in 6-bit two's complement, in binary?",
        reference: "110001",
        explanation: "15 = 001111; inverting gives 110000, and adding 1 gives 110001. The most significant bit is 1, so the value is negative."
      }
    },
    "cps2390-sim-04": {
      en: {
        stem: "A 3-to-8 decoder has 3 input lines. Under normal operation, how many outputs are asserted at any one time?",
        options: {
          a: "1",
          b: "2",
          c: "3",
          d: "8"
        },
        explanation: "A decoder maps an n-bit input to 2^n outputs; at any moment only the output matching the input code is 1."
      }
    },
    "cps2390-sim-05": {
      en: {
        stem: "Which statement about latches and flip-flops is correct?",
        options: {
          a: "A latch samples on the clock edge, a flip-flop is level-transparent",
          b: "A latch is level-sensitive, a flip-flop is edge-triggered",
          c: "Neither of them can store data",
          d: "Flip-flops are only used in combinational logic"
        },
        explanation: "A latch is transparent while the enable level is asserted; a flip-flop updates its state only on a clock edge, so it is better suited to registers."
      }
    },
    "cps2390-sim-06": {
      en: {
        stem: "What does the Program Counter (PC) hold?",
        options: {
          a: "The machine code of the instruction currently executing",
          b: "The address of the next instruction to be executed",
          c: "The result of the most recent operation",
          d: "The address of the top element of the stack"
        },
        explanation: "During the FETCH phase the instruction pointed to by the PC is loaded into the IR, after which the PC is incremented to point to the next instruction."
      }
    },
    "cps2390-sim-07": {
      en: {
        stem: "During the instruction cycle, in which phase is the effective address of a memory operand computed?",
        options: {
          a: "FETCH",
          b: "DECODE",
          c: "EVALUATE ADDRESS",
          d: "STORE RESULT"
        },
        explanation: "The EVALUATE ADDRESS phase computes the memory address according to the addressing mode; instructions that do not access memory can skip this phase."
      }
    },
    "cps2390-sim-08": {
      en: {
        stem: "Does the LC-3 LEA instruction access memory?",
        options: {
          a: "Yes, it reads the contents of the target address",
          b: "No, it only loads the computed address into a register",
          c: "Yes, it writes to the target address",
          d: "Only in supervisor mode"
        },
        explanation: "LEA computes a PC-relative address and writes it into DR without reading or writing memory; this is the key difference from LD."
      }
    },
    "cps2390-sim-09": {
      en: {
        stem: "When counting the even numbers in an array, the most critical step in the loop body is:",
        options: {
          a: "Add 1 to each array element",
          b: "Test whether the least significant bit is 0, and increment the count if it is",
          c: "Invert all array elements",
          d: "Check only the first element"
        },
        explanation: "An even number has LSB 0; use AND with 1 to get the LSB, branch with BRz, update the counter, then advance the pointer."
      }
    },
    "cps2390-sim-10": {
      en: {
        stem: "The ASCII code of the character '7' is x37. To convert it to the numeric value 7, you should:",
        options: {
          a: "Add x30",
          b: "Subtract x30",
          c: "Invert it",
          d: "XOR with xFF"
        },
        explanation: "The ASCII codes of the digit characters '0'–'9' are contiguous; subtracting the code of '0', x30, yields the numeric value."
      }
    },
    "cps2390-sim-11": {
      en: {
        stem: "Read the following pseudocode. What is the final value of R0?\nR0 = 0\nfor i = 1 to 5:\n    R0 = R0 + i",
        reference: "15",
        explanation: "Accumulating 1+2+3+4+5 = 15; the loop includes all three parts: initialization, condition, and update."
      }
    },
    "cps2390-sim-12": {
      en: {
        stem: "When implementing a while loop in LC-3, where should the loop condition be tested?",
        options: {
          a: "After the loop body executes, without returning to the condition",
          b: "Before the loop body; exit if the condition is false",
          c: "Only once at the end of the program",
          d: "Automatically tested by the TRAP instruction"
        },
        explanation: "A while loop tests first and executes afterward; in LC-3 you branch out before the loop body when the condition fails, and jump back to the test at the end of the body."
      }
    },
    "cps2390-sim-13": {
      en: {
        stem: "When debugging an LC-3 program, the main purpose of setting a breakpoint is to:",
        options: {
          a: "Make the program run faster",
          b: "Pause the program at a specified location so you can inspect registers and memory",
          c: "Automatically fix all syntax errors",
          d: "Convert assembly code into C code"
        },
        explanation: "A breakpoint splits the program into observable segments; combined with single-stepping and watching, it locates when the state goes wrong."
      }
    },
    "cps2390-sim-14": {
      en: {
        stem: "A string is terminated by x0000. If 'A','B','C',x0000 are stored starting at x4000, and the program counts characters one by one until it reads 0, what is the final count?",
        reference: "3",
        explanation: "Only the three non-zero characters 'A','B','C' are counted; x0000 is the terminator and is not included in the length."
      }
    },
    "cps2390-sim-15": {
      en: {
        stem: "In a two-pass assembler, in which pass is the symbol table primarily built?",
        options: {
          a: "The first pass",
          b: "The second pass",
          c: "At link time",
          d: "At run time"
        },
        explanation: "The first pass maintains the location counter and records label addresses; the second pass uses the symbol table to resolve operands and generate machine code."
      }
    },
    "cps2390-sim-16": {
      en: {
        stem: "What extra value does the .STRINGZ directive place at the end of a string?",
        options: {
          a: "x20",
          b: "x0A",
          c: "x0000",
          d: "xFF"
        },
        explanation: ".STRINGZ generates a zero-terminated string, so a program can process it character by character until it reads x0000."
      }
    },
    "cps2390-sim-17": {
      en: {
        stem: "The purpose of the .ORIG directive is to:",
        options: {
          a: "Specify the starting address of the program in memory",
          b: "Clear the PC at run time",
          c: "Declare an external symbol",
          d: "Stop program execution"
        },
        explanation: ".ORIG tells the assembler where to place the following code and data; it generates no run-time instruction."
      }
    },
    "cps2390-sim-18": {
      en: {
        stem: "If the first instruction after .ORIG x3000 is at x3000, and the label LOOP is at the 5th instruction (each instruction occupies one address), what is the address of LOOP?",
        reference: "x3004",
        explanation: "Starting at x3000, the 1st instruction is at x3000 and the 5th is at x3004."
      }
    },
    "cps2390-sim-19": {
      en: {
        stem: "Which statement about .END and HALT is correct?",
        options: {
          a: ".END generates a HALT instruction that stops the CPU at run time",
          b: ".END only tells the assembler to stop processing; it does not stop the CPU at run time",
          c: "HALT is a pseudo-instruction and generates no machine code",
          d: "The two are completely equivalent"
        },
        explanation: ".END is an assembler directive; HALT is TRAP x25 and only stops the machine at run time."
      }
    },
    "cps2390-sim-20": {
      en: {
        stem: "What is the purpose of the .EXTERNAL directive?",
        options: {
          a: "Declare that a symbol is defined in another module",
          b: "Write data to an external device",
          c: "Make the program skip external interrupts",
          d: "Export register contents"
        },
        explanation: ".EXTERNAL lets the current module reference a symbol defined in another module; the linker resolves its address."
      }
    },
    "cps2390-sim-21": {
      en: {
        stem: "The LC-3 stack grows toward lower addresses. When pushing an element, you usually first:",
        options: {
          a: "Add 1 to R6, then write",
          b: "Subtract 1 from R6, then write",
          c: "Write first, then add 1 to R6",
          d: "R6 does not need to move"
        },
        explanation: "When the stack grows toward lower addresses, push first decrements the stack pointer to make room, then writes the data to the new top."
      }
    },
    "cps2390-sim-22": {
      en: {
        stem: "The basic property of a queue is:",
        options: {
          a: "Last in, first out",
          b: "First in, first out",
          c: "Random access",
          d: "Can hold only one element"
        },
        explanation: "A queue inserts at the tail and deletes at the head, following FIFO."
      }
    },
    "cps2390-sim-23": {
      en: {
        stem: "Given a pointer to the predecessor of a node in a linked list, the time complexity of inserting a new node after that node is:",
        options: {
          a: "O(1)",
          b: "O(log n)",
          c: "O(n)",
          d: "O(n²)"
        },
        explanation: "Only the pointers of the new node and the adjacent nodes need to be changed; no other elements are moved."
      }
    },
    "cps2390-sim-24": {
      en: {
        stem: "Compared with arrays, the main advantage of a linked list is:",
        options: {
          a: "It supports O(1) random access",
          b: "Insertion and deletion do not require moving many elements",
          c: "It always uses less memory",
          d: "It needs no pointers"
        },
        explanation: "Linked lists insert and delete by changing pointers; the cost is that random access is not supported and each node needs extra storage for a pointer."
      }
    },
    "cps2390-sim-25": {
      en: {
        stem: "What problem is most likely when recursion goes too deep?",
        options: {
          a: "Stack overflow",
          b: "The clock stops",
          c: "Memory addresses expand automatically",
          d: "Condition codes are cleared"
        },
        explanation: "Each recursive call must save a return address and local state on the stack; excessive depth exhausts stack space."
      }
    },
    "cps2390-sim-26": {
      en: {
        stem: "A circular queue has capacity 8 and tracks its state with head, tail, and count. When count = 8, what state is the queue in?",
        reference: "Full",
        explanation: "Storing the element count distinguishes empty from full; count equal to the capacity means the queue is full."
      }
    },
    "cps2390-sim-27": {
      en: {
        stem: "Push 1, 2, 3 in order, then pop twice in a row. What value does the second pop return?",
        reference: "2",
        explanation: "A stack is LIFO: the first pop returns 3, the second pop returns 2."
      }
    },
    "cps2390-sim-28": {
      en: {
        stem: "Searching a singly linked list of length n for a value has a worst-case time complexity of:",
        options: {
          a: "O(1)",
          b: "O(log n)",
          c: "O(n)",
          d: "O(n²)"
        },
        explanation: "A linked list does not support indexed random access; you must compare node by node from the head, checking n nodes in the worst case."
      }
    },
    "cps2390-sim-29": {
      en: {
        stem: "In the LC-3 keyboard status register KBSR, bit 15 indicates:",
        options: {
          a: "Whether interrupts are enabled",
          b: "Whether new input data is ready",
          c: "Whether the display is ready",
          d: "Whether the CPU is currently in supervisor mode"
        },
        explanation: "KBSR[15] is the ready bit: 1 means a new character is available in KBDR; bit 14 is the interrupt enable."
      }
    },
    "cps2390-sim-30": {
      en: {
        stem: "The address of the LC-3 keyboard data register KBDR is:",
        options: {
          a: "xFE00",
          b: "xFE02",
          c: "xFE04",
          d: "xFE06"
        },
        explanation: "KBSR = xFE00, KBDR = xFE02; DSR = xFE04, DDR = xFE06."
      }
    },
    "cps2390-sim-31": {
      en: {
        stem: "A value of 0 in bit 15 of the display status register DSR means:",
        options: {
          a: "The next character can be written immediately",
          b: "The previous character has not finished displaying; the device is not ready",
          c: "The display is powered off",
          d: "Interrupts are disabled"
        },
        explanation: "DSR[15] is the ready bit; when it is 0 the CPU should keep polling and must not write to DDR."
      }
    },
    "cps2390-sim-32": {
      en: {
        stem: "In the LC-3, the Trap Vector Table is located in which region of memory?",
        options: {
          a: "x0000–x00FF",
          b: "x0100–x01FF",
          c: "xFE00–xFFFF",
          d: "x3000–x3FFF"
        },
        explanation: "The Trap vector table is at x0000–x00FF; the interrupt vector table is at x0100–x01FF; device registers start at xFE00."
      }
    },
    "cps2390-sim-33": {
      en: {
        stem: "A key difference between TRAP and JSR is:",
        options: {
          a: "TRAP stores the return address in R7, JSR uses the stack",
          b: "TRAP enters an OS routine through the vector table and uses the system stack; JSR saves the return address in R7",
          c: "JSR cannot jump",
          d: "The two are exactly the same"
        },
        explanation: "TRAP is used for system calls; it goes through the Trap Vector Table into supervisor mode and pushes the return address onto the system stack. JSR/JSRR place the return address in R7."
      }
    },
    "cps2390-sim-34": {
      en: {
        stem: "Executing the RTI instruction:",
        options: {
          a: "Only increments the PC by 1",
          b: "Pops PSR and PC from the system stack, restoring the interrupted program",
          c: "Writes R7 into the PC",
          d: "Disables all interrupts"
        },
        explanation: "RTI pops PSR and PC; when returning from supervisor to user mode, it also switches back to the user stack pointer."
      }
    },
    "cps2390-sim-35": {
      en: {
        stem: "For an LC-3 device to generate an interrupt request, in addition to the ready bit being set, it also requires:",
        options: {
          a: "Bit 14 (the interrupt-enable bit) of KBSR/DSR to be 1",
          b: "Bit 15 of KBSR to be cleared",
          c: "Bit 15 of PSR to be 1",
          d: "R7 to be 0"
        },
        explanation: "The interrupt signal is the AND of the ready bit and the interrupt-enable bit; only when bit 14 = 1 may the device raise an interrupt."
      }
    },
    "cps2390-sim-36": {
      en: {
        stem: "When does the CPU check for interrupt signals?",
        options: {
          a: "Halfway through executing each instruction",
          b: "At instruction boundaries, i.e., after one instruction completes and before the next fetch",
          c: "Only at the end of the program",
          d: "Only when a TRAP instruction executes"
        },
        explanation: "An interrupt does not break into an instruction; the CPU checks INT at instruction boundaries, ensuring each instruction completes atomically."
      }
    },
    "cps2390-sim-37": {
      en: {
        stem: "The keyboard interrupt has priority 4 and power failure has priority 6. If both request at the same time, the CPU handles first:",
        options: {
          a: "The keyboard",
          b: "Power failure",
          c: "A random choice",
          d: "Neither"
        },
        explanation: "A larger number means higher priority; 6 > 4, so power failure is handled first."
      }
    },
    "cps2390-sim-38": {
      en: {
        stem: "In the LC-3, the address range xFE00–xFFFF is used for:",
        options: {
          a: "Normal user data",
          b: "Memory-mapped I/O device registers",
          c: "The interrupt vector table",
          d: "The operating system stack"
        },
        explanation: "This range is mapped to device registers; access is privileged and requires supervisor mode."
      }
    },
    "cps2390-sim-39": {
      en: {
        stem: "Which of the following instructions is privileged and can only execute in supervisor mode?",
        options: {
          a: "ADD",
          b: "LD",
          c: "HALT (TRAP x25)",
          d: "BR"
        },
        explanation: "HALT enters an OS service routine through TRAP to stop the clock, which is a privileged operation; ordinary arithmetic and branch instructions are not privileged."
      }
    },
    "cps2390-sim-40": {
      en: {
        stem: "Compared with polling, the main advantage of interrupt-driven I/O is:",
        options: {
          a: "Simpler hardware, no status registers needed",
          b: "The CPU does not have to spin waiting and can do other computation in parallel",
          c: "Data is never lost",
          d: "No operating system is needed"
        },
        explanation: "Polling makes the CPU spin on the ready bit; interrupts let the device notify the CPU, so the waiting time can be used for useful computation."
      }
    },
    "cps2390-fin24-tf-01": {
      zh: {
        stem: "处理单元（Processing unit）使用 Memory Status Register 与 Memory Data Register 与内存交互。",
        options: {
          T: "正确",
          F: "错误"
        },
        explanation: "处理单元通过 MAR（Memory Address Register）与 MDR 访存，不存在 Memory Status Register。"
      }
    },
    "cps2390-fin24-tf-02": {
      zh: {
        stem: "对于 LC-3 ISA，ADD 指令不需要 EVALUATE ADDRESS 阶段。",
        options: {
          T: "正确",
          F: "错误"
        },
        explanation: "ADD 的操作数来自寄存器或立即数，不需要计算内存地址。"
      }
    },
    "cps2390-fin24-tf-03": {
      zh: {
        stem: "在 LC-3 中，要为键盘启用中断驱动的 I/O，应将 KBSR 的 bit 15 置为 1。",
        options: {
          T: "正确",
          F: "错误"
        },
        explanation: "bit15 是 ready 位，由设备置位；中断使能是 bit14。"
      }
    },
    "cps2390-fin24-tf-04": {
      zh: {
        stem: "汇编语言程序所访问的数据，必须属于包含这些访问指令的同一个模块。",
        options: {
          T: "正确",
          F: "错误"
        },
        explanation: "可用 .EXTERNAL 引用其他模块的符号，链接器负责解析。"
      }
    },
    "cps2390-fin24-tf-05": {
      zh: {
        stem: "如果输出状态寄存器 DSR 的 bit 15 被置为 0，微处理器就可以把一个 ASCII 码送到显示器上显示。",
        options: {
          T: "正确",
          F: "错误"
        },
        explanation: "DSR[15]=0 表示显示器尚未就绪，不能写入 DDR。"
      }
    },
    "cps2390-fin24-tf-06": {
      zh: {
        stem: "TRAP 指令在把服务例程的起始地址装入 PC 之前，先把 TRAP 指令之后那条指令的地址存入 R7。",
        options: {
          T: "正确",
          F: "错误"
        },
        explanation: "本卷答案键为 T。严格按 LC-3 机制，TRAP 把 PC 与 PSR 压入 supervisor stack；R7 保存返回地址是 JSR 的做法，建议以课件与教材为准理解两者差异。"
      }
    },
    "cps2390-fin24-tf-07": {
      zh: {
        stem: "LC-3 使用专门的输入/输出指令与 I/O 设备通信。",
        options: {
          T: "正确",
          F: "错误"
        },
        explanation: "LC-3 使用 memory-mapped I/O，用 LD/ST 访问设备寄存器，没有专门的 I/O 指令。"
      }
    },
    "cps2390-fin24-tf-08": {
      zh: {
        stem: "若 R6 是栈指针，且栈中每个元素占两个内存地址，则对栈执行一次 push 操作需要把 R6 减 2。",
        options: {
          T: "正确",
          F: "错误"
        },
        explanation: "LC-3 栈向低地址增长；每个元素占 2 个地址时，push 前 R6 减 2。"
      }
    },
    "cps2390-fin24-tf-09": {
      zh: {
        stem: "I/O 设备在需要与微处理器交互时可以主动向其发信号。这种交互方式称为中断（interrupt）。",
        options: {
          T: "正确",
          F: "错误"
        },
        explanation: "设备主动发信号请求服务即中断；轮询是 CPU 主动反复查询。"
      }
    },
    "cps2390-fin24-tf-10": {
      zh: {
        stem: "JSR 指令只能跳转到距离该 JSR 指令 +511 到 −512 个地址范围内的子程序。",
        options: {
          T: "正确",
          F: "错误"
        },
        explanation: "JSR 使用 11 位 PC 相对偏移，范围约为 +1023/−1024；+511/−512 是 9 位偏移（如 LD/BR）的范围。"
      }
    },
    "cps2390-fin24-mc-01": {
      zh: {
        stem: "位于 x4232 的指令 TRAP x23 会使 R7 被装入：",
        options: {
          a: "x4232",
          b: "x4233",
          c: "x4232 的内容",
          d: "x4233 的内容"
        },
        explanation: "答案键为 b，即下一条指令地址 x4233。注意：严格按 LC-3 机制，TRAP 用系统栈保存返回地址，不用 R7；本题按试卷答案键作答。"
      }
    },
    "cps2390-fin24-mc-02": {
      zh: {
        stem: "对于一个具有 16 位地址空间的存储器，其可寻址性（addressability）是：",
        options: {
          a: "16 bits",
          b: "8 bits",
          c: "2^16 bits",
          d: "无法确定"
        },
        explanation: "16 位地址空间只说明有 2^16 个地址；每个地址存多少位（addressability）题目没有给出。"
      }
    },
    "cps2390-fin24-mc-03": {
      zh: {
        stem: "指令周期的 Decode 阶段检查指令的 ________ 部分。",
        options: {
          a: "立即数（字面值）",
          b: "Opcode（操作码）",
          c: "偏移量",
          d: "寄存器"
        },
        explanation: "Decode 阶段解析 opcode，确定要执行的操作与后续阶段。"
      }
    },
    "cps2390-fin24-mc-04": {
      zh: {
        stem: "如果一次访存所需时间是一次寄存器访问的 100 倍，那么一条 LDR 指令所需的机器周期数将比一条 JMP R3 指令 ___。",
        options: {
          a: "更少",
          b: "更多",
          c: "数量相同",
          d: "无法根据给定信息确定"
        },
        explanation: "LDR 需要访存取操作数，JMP 只改 PC，不访存；因此 LDR 需要更多周期。"
      }
    },
    "cps2390-fin24-mc-05": {
      zh: {
        stem: "若 R4 中为 x6000，且 JSRR 指令存放在 x3002，则执行 JSRR R4 会使 PC 被装入：",
        options: {
          a: "x6000",
          b: "x6001",
          c: "x3002",
          d: "x3003"
        },
        explanation: "JSRR 把基址寄存器 R4 的内容 x6000 装入 PC，同时把返回地址 x3003 存入 R7。"
      }
    },
    "cps2390-fin24-mc-06": {
      zh: {
        stem: "在 KBSR 中，中断信号由以下哪两项相与（AND）产生：",
        options: {
          a: "起始位与停止位",
          b: "ready 位与中断使能位",
          c: "ready 位与起始位",
          d: "起始位与中断使能位"
        },
        explanation: "ready（bit15）与中断使能（bit14）同时为 1 时，设备才发出中断请求。"
      }
    },
    "cps2390-fin24-mc-07": {
      zh: {
        stem: "在 16 位地址空间 A[15:0] 中，若把 A[15:13] = 111 分配给 I/O 设备寄存器，则内存映射 I/O 地址的数量是：",
        options: {
          a: "8192",
          b: "4096",
          c: "1024",
          d: "2048"
        },
        explanation: "固定高 3 位为 111，剩余 13 位自由，共 2^13 = 8192 个地址。"
      }
    },
    "cps2390-fin24-mc-08": {
      zh: {
        stem: "如果键盘硬件在读取 KBDR 中的字符时没有检查 KBSR 的 ready 位，可能发生以下哪种情况：",
        options: {
          a: "一切都会正常工作。",
          b: "程序可能漏读已经键入的字符。",
          c: "程序会重复多次读到同一个键。",
          d: "不会输入任何字符。"
        },
        explanation: "未等 ready 就读取，KBDR 中仍是旧字符，程序会重复读到同一个键。"
      }
    },
    "cps2390-fin24-mc-09": {
      zh: {
        stem: "执行下面的程序时，用户输入两个数字。为什么在把它们相加之前，需要先给每个数加上 ASCII（xFFD0）这个值？\n\n.ORIG x3000\nTRAP x23\nLD R2, ASCII\nADD R1, R2, R0\nTRAP x23\nADD R0, R0, R2\nADD R0, R0, R1\nASCII .FILL xFFD0\n.END",
        options: {
          a: "为了去掉 ASCII 模板；xFFD0 是 x0030 的负数，而 x0030 是 '0' 的 ASCII 码。",
          b: "程序是错的，它无法正确相加。",
          c: "为了把十六进制转换成二进制。",
          d: "因为这些数是 2 的补码形式。"
        },
        explanation: "输入的是 ASCII 数字字符，减去 x30 才得到数值；xFFD0 是 −x0030 的补码。"
      }
    },
    "cps2390-fin24-mc-10": {
      zh: {
        stem: "PC 会被递增，以便在下一个指令周期处理下一条指令。这发生在：",
        options: {
          a: "FETCH 阶段",
          b: "DECODE 阶段",
          c: "EVAL ADDRESS 阶段",
          d: "EXEC 阶段"
        },
        explanation: "FETCH 取指令到 IR 后立即递增 PC，使其指向下一条指令。"
      }
    },
    "cps2390-fin24-fill-01": {
      en: {
        stem: "Fill in the blank: If we add the 2's complement representation of k to the 2's complement representation of −k, the result will be ________.",
        reference: "all 0's, plus a carry",
        explanation: "k + (−k) = 0; in two's complement addition this produces an outgoing carry while the low n bits are all 0."
      }
    },
    "cps2390-fin24-fill-02": {
      en: {
        stem: "Fill in the blank: 110001 is the 6-bit 2's complement representation for ________.",
        reference: "−15",
        explanation: "The most significant bit is 1, so the value is negative; inverting and adding 1 gives 001111 = 15, so the value is −15."
      }
    },
    "cps2390-fin24-fill-03": {
      en: {
        stem: "Fill in the blank: ADD is an example of ________ operators; AND, NOT are examples of ________ operators.",
        reference: "arithmetic; logical",
        explanation: "ADD performs arithmetic; AND/NOT perform bitwise logical operations."
      }
    },
    "cps2390-fin24-fill-04": {
      en: {
        stem: "Fill in the blank: The ________ is the mechanism inside a computer that does the arithmetic and logical operations.",
        reference: "ALU (Arithmetic Logic Unit)",
        explanation: "The ALU is the component of the processing unit that performs arithmetic and logical operations."
      }
    },
    "cps2390-fin24-fill-05": {
      en: {
        stem: "Fill in the blank: If 16 bits are used to specify the address space of a memory, the memory has ________ uniquely identifiable locations.",
        reference: "65536 (2^16)",
        explanation: "A 16-bit address can distinguish 2^16 = 65536 addresses."
      }
    },
    "cps2390-fin24-fill-06": {
      en: {
        stem: "Fill in the blank: Memory supplies data and accepts data to/from other devices through the register called ________.",
        reference: "MDR (Memory Data Register)",
        explanation: "MDR holds the data read from or written to memory; MAR holds the address."
      }
    },
    "cps2390-fin24-fill-07": {
      en: {
        stem: "Fill in the blank: The size of the quantities normally processed by the ALU is often referred to as the ________ of the computer.",
        reference: "word length",
        explanation: "Word length is the number of bits the ALU normally processes at a time."
      }
    },
    "cps2390-fin24-fill-08": {
      en: {
        stem: "Fill in the blank: The Program Counter contains the ________.",
        reference: "address of the next instruction to be processed",
        explanation: "The PC points to the address of the next instruction to be fetched, not the current one."
      }
    },
    "cps2390-fin24-fill-09": {
      en: {
        stem: "Fill in the blank: For a particular 16-bit ISA, the LDR instruction has the format <Opcode=0110><DR><BaseR><OFFSET>. If there are 4 registers, the number of bits available to specify the offset is ________.",
        reference: "4",
        explanation: "The exam answer key gives 4. Note: with the standard LC-3 layout of a 4-bit opcode, 3-bit DR, and 3-bit BaseR, the offset would be 6 bits; this answer follows the exam's stated format and key—confirm with the instructor."
      }
    },
    "cps2390-fin24-fill-10": {
      en: {
        stem: "Fill in the blank: LD, LDR, LDI, LEA, ST, STR, and STI are ________ instructions of the LC-3 ISA.",
        reference: "data movement",
        explanation: "These instructions move data or addresses between registers and memory."
      }
    },
    "cps2390-fin24-q04": {
      en: {
        stem: "Symbol table exercise: build a symbol table for the following program.\n\n.ORIG x3000\nST R3, SAVE3\nST R2, SAVE2\nAND R2, R2, #0\nTEST TRAP x23\nBRz TEST\nADD R1, R0, #-10\nBRn FINISH\nADD R1, R0, #-15\nNOT R1, R1\nBRn FINISH\nTRAP x25\nFINISH ADD R2, R2, #1\nTRAP x25\nSAVE2 .FILL x0000\nSAVE3 .FILL x0000\n.END",
        reference: "TEST = x3003; FINISH = x300B; SAVE2 = x300D; SAVE3 = x300E. Note that each instruction occupies one address, incrementing in order of appearance.",
        explanation: "Counting line by line from x3000: after ST, ST, AND, TEST is at x3003; continuing onward, FINISH is at x300B; the data SAVE2 is at x300D and SAVE3 at x300E."
      }
    },
    "cps2390-fin24-q05": {
      en: {
        stem: "Circuit question: a storage element with a select line S. When S = 0, what is the relationship between output Z and input A? When S = 1, what is Z?",
        reference: "When S = 0, Z = A (transparent); when S = 1, Z holds its previous value (storage).",
        explanation: "This is a level-sensitive D latch: it follows the input while enabled and holds its last state while disabled."
      }
    },
    "cps2390-fin24-q06": {
      en: {
        stem: "Comparator question: design a 1-bit comparator with inputs A and B and outputs G (A>B), E (A=B), and L (A<B). Write the truth table and give the expressions for G, E, and L.",
        reference: "Truth table: 00→G0 E1 L0; 01→G0 E0 L1; 10→G1 E0 L0; 11→G0 E1 L0. Expressions: G = A·B'; E = A·B + A'·B'; L = A'·B.",
        explanation: "Compare A and B row by row; E can be implemented with XNOR, while G and L cover the two unequal cases."
      }
    },
    "cps2390-fin24-q07": {
      en: {
        stem: "Program reading: memory x5000–x5FFF holds 16-bit two's complement integers. The program reads them one by one starting at x5000, uses AND with 1 to test the least significant bit, increments a counter when the LSB is 1, and finally writes the count to x6000. What does this program do?",
        reference: "It counts the number of odd numbers in x5000–x5FFF and stores the result at x6000.",
        explanation: "LSB = 1 means odd; the loop runs x1000 times, the counter is R3, and the result is written to x6000 with STI."
      }
    },
    "cps2390-fin24-q08": {
      en: {
        stem: "Program reading: DATA contains x1234, and R0 holds a bit position in advance. The program loops, shifting 1 left by R0 bits, ANDs it with DATA, accumulates bit by bit, and finally writes to RESULT. Describe what it does in no more than 20 words.",
        reference: "It right-shifts DATA by R0 bits and stores the result in x4000.",
        explanation: "R2 enumerates the position of each result bit; R3 = R2 shifted left by R0 is used to test bit R0+i of DATA; when that bit is 1, bit i of R6 is set. In the end R6 equals DATA >> R0."
      }
    },
    "cps2390-fin24-q09": {
      en: {
        stem: "Program reading: DATA holds 10 numbers in advance. The program uses SUB1 to compare adjacent numbers and calls SUB2 to swap them when the former is greater than the latter; the outer and inner loops repeatedly scan the array. What does the program ultimately do to DATA?",
        reference: "It sorts the 10 numbers in DATA in ascending order (bubble sort).",
        explanation: "Adjacent compare-and-swap is bubble sort; the outer loop controls the number of passes, and the inner loop pushes larger values toward the end step by step."
      }
    },
    "cps2390-fin24-q10": {
      en: {
        stem: "Program reading: memory A holds an integer greater than 2 and less than 32768. The program uses the MOD subroutine to try divisors starting from 2; if a divisor divides evenly it jumps to STORE0, otherwise it increments the divisor; if no divisor up to A−1 divides evenly, STORE1 increments the count. What is the program determining?",
        reference: "It determines whether A is a prime number; if it is prime, 1 is stored in RESULT, otherwise 0.",
        explanation: "Trying all divisors from 2 to A−1, the number is prime if none of them divides it."
      }
    },
    "cps2390-fin24-q11": {
      en: {
        stem: "32-bit addition question: the program stores two 32-bit numbers in the low 16 bits and high 16 bits of NUM1/NUM2, adds the low 16 bits first, calls subroutine X to obtain the carry, and finally adds the high 16 bits. Complete the instructions or operands at (a)–(g).",
        reference: "(a) JSR X; (b) LDR R1, R3, #1; (c) LDR R2, R4, #1; (d) STR R0, R5, #1; (e) BRn LABEL; (f) BRn ADDING; (g) ADD R2, R2, #0.",
        explanation: "After adding the low 16 bits, X is called to compute the carry; when adding the high 16 bits, the carry R6 is included. X uses the sign bit to determine whether a carry was produced."
      }
    }
  };

  const data = StudyHub.courseData.cps2390;
  data.i18n = Object.assign(data.i18n || {}, pack);
})();
