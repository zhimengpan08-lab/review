(function () {
  "use strict";

  StudyHub.registerCourseData("cps2390", "units", [
    {
      id: "ch1",
      number: "01",
      title: "计算机系统导论",
      englishTitle: "Welcome Aboard",
      lecture: "Chapter 1",
      chapter: "Chapter 1",
      summary: "从整体上认识计算机系统的硬件组成、存储程序思想和抽象层次，并建立后续 LC-3 学习的坐标系。",
      source: "Patt_IntrotoComputing_3e_Ch001_Option2_LecturePPT",
      sections: [
        {
          title: "计算机系统的组成",
          source: "Ch1 slides",
          points: [
            "计算机系统由硬件与软件共同组成：硬件是电子与机械部件，软件是告诉硬件做什么的程序与数据。",
            "输入设备把外部信息送入计算机，输出设备把结果送回外部世界；存储器保存程序与数据。",
            "处理器（CPU）负责解释并执行指令，是“计算”发生的核心部件。"
          ]
        },
        {
          title: "存储程序思想",
          source: "Ch1 slides",
          points: [
            "Stored-program 概念：程序和数据以二进制形式存放在同一存储器中，计算机按地址逐条取指执行。",
            "程序可以像数据一样被读取、修改和加载，这让通用计算机成为可能。",
            "指令与数据在内存中没有本质区别，区别来自 CPU 如何使用它们。"
          ]
        },
        {
          title: "抽象与层次",
          source: "Ch1 slides",
          points: [
            "计算机系统按层次组织：问题 → 算法 → 程序 → 指令集 → 微体系结构 → 逻辑门 → 晶体管。",
            "每一层只暴露必要接口，隐藏下层细节，降低理解与设计的复杂度。",
            "ISA（指令集体系结构）是软件与硬件之间的关键契约。"
          ]
        },
        {
          title: "为什么学习 LC-3",
          source: "Ch1 slides",
          points: [
            "LC-3 是一个简单但完整的 16 位 ISA，用来把“计算机如何工作”讲清楚。",
            "课程后续的二进制、逻辑门、汇编、数据结构和 I/O 都会落到 LC-3 上。",
            "掌握 LC-3 后，再迁移到 x86、ARM 等真实 ISA 只是规模与细节的扩展。"
          ]
        }
      ],
      pitfalls: [
        "把“计算机”只等同于 CPU，忽略存储器、输入输出与软件。",
        "误以为程序和数据在内存中必须放在不同区域。",
        "把抽象层次当成物理层次，混淆 ISA 与具体实现。"
      ],
      glossary: [
        { term: "hardware", meaning: "计算机的电子与机械部件。" },
        { term: "software", meaning: "程序与数据，规定硬件的行为。" },
        { term: "stored-program", meaning: "程序与数据都以二进制形式存放在存储器中的思想。" },
        { term: "ISA", meaning: "指令集体系结构，软件与硬件之间的接口规范。" },
        { term: "abstraction", meaning: "隐藏下层细节、只暴露必要接口的方法。" }
      ],
      quick: ["硬件 + 软件 = 计算机系统。", "程序和数据同存于内存。", "ISA 是软硬件契约。", "LC-3 是后续内容的统一载体。"]
    },
    {
      id: "ch2",
      number: "02",
      title: "位、数据类型与运算",
      englishTitle: "Bits, Data Types, and Operations",
      lecture: "Chapter 2",
      chapter: "Chapter 2",
      summary: "掌握二进制、十六进制、无符号与补码表示，理解范围、符号扩展、溢出以及 ASCII 与浮点编码。",
      source: "Patt_IntrotoComputing_3e_Ch002_Option2_LecturePPT",
      sections: [
        {
          title: "进位制与转换",
          source: "Ch2 slides",
          points: [
            "n 位二进制可表示 2ⁿ 种不同组合；十六进制每位对应 4 位二进制。",
            "二进制转十进制按权展开；十进制转二进制用除 2 取余或按权拆分。",
            "十六进制与二进制互换按 4 位一组，是最常用的手工转换方式。"
          ]
        },
        {
          title: "无符号与补码",
          source: "Ch2 slides",
          points: [
            "n 位无符号整数范围是 0 到 2ⁿ−1；16 位可表示 0 到 65535。",
            "补码（2's complement）用最高位作符号位：0 为正，1 为负；n 位范围是 −2ⁿ⁻¹ 到 2ⁿ⁻¹−1。",
            "负数补码 = 对应正数按位取反再加 1；补码减法可转化为加上负数。",
            "符号扩展时复制符号位，保证数值不变。"
          ]
        },
        {
          title: "逻辑与算术运算",
          source: "Ch2 slides",
          points: [
            "按位运算 AND、OR、NOT、XOR 直接作用于每一位，常用于掩码、置位、清零与取反。",
            "补码加法：相同符号相加而结果符号改变即为溢出；无符号加法看最高位进位。",
            "左移一位近似乘 2，右移一位近似除 2；算术右移保留符号位。"
          ]
        },
        {
          title: "字符与浮点编码",
          source: "Ch2 slides",
          points: [
            "ASCII 用 7 位编码可打印字符与控制字符；数字 '0'–'9' 的编码是 x30–x39。",
            "ASCII 数字转数值要减去 x30；大小写字母相差 x20。",
            "IEEE 754 浮点数由符号位、指数（含 bias）和尾数（隐含前导 1）组成，不能与补码整数混用。"
          ]
        }
      ],
      pitfalls: [
        "把补码的符号位当成普通数值位，导致范围计算错误。",
        "负数取反后忘记加 1。",
        "把 ASCII 字符的编码直接当数值参与运算。",
        "认为所有 16 位模式都表示同一个整数，忽略有无符号的解释。"
      ],
      glossary: [
        { term: "2's complement", meaning: "用取反加 1 表示负数、便于统一加减法的编码。" },
        { term: "sign extension", meaning: "扩展位宽时复制符号位以保持数值。" },
        { term: "overflow", meaning: "运算结果超出可表示范围。" },
        { term: "mask", meaning: "用于选择或清除某些位的位模式。" },
        { term: "ASCII", meaning: "用 7 位编码表示字符的标准。" },
        { term: "IEEE 754", meaning: "浮点数的符号、指数、尾数编码标准。" }
      ],
      quick: ["n 位补码范围：−2ⁿ⁻¹ 到 2ⁿ⁻¹−1。", "负数 = 取反 + 1。", "'0' = x30，大小写差 x20。", "符号相同相加却变号 → 溢出。"]
    },
    {
      id: "ch3",
      number: "03",
      title: "数字逻辑结构",
      englishTitle: "Digital Logic Structures",
      lecture: "Chapter 3",
      chapter: "Chapter 3",
      summary: "从晶体管开关到逻辑门，再到组合逻辑与存储元件，理解计算机底层如何用 0/1 完成计算与记忆。",
      source: "Patt_IntrotoComputing_3e_Ch003_Option2_LecturePPT",
      sections: [
        {
          title: "晶体管与逻辑门",
          source: "Ch3 slides",
          points: [
            "MOS 晶体管可看作由栅极控制的开关，NMOS/PMOS 互补构成 CMOS 逻辑。",
            "AND、OR、NOT 是基本门；NAND、NOR、XOR 可由基本门组合得到。",
            "任何布尔函数都可以用 AND、OR、NOT 的二级形式（SOP/POS）实现。"
          ]
        },
        {
          title: "组合逻辑电路",
          source: "Ch3 slides",
          points: [
            "组合逻辑的输出只取决于当前输入，没有记忆。",
            "译码器（decoder）把 n 位输入映射为 2ⁿ 条输出中唯一有效的一条。",
            "多路选择器（mux）根据 select 线从多路输入中选一路送到输出。",
            "全加器由两个半加器与一个 OR 门构成，产生 sum 与 carry-out。"
          ]
        },
        {
          title: "时序逻辑与存储",
          source: "Ch3 slides",
          points: [
            "存储元件必须把输出反馈到输入，才能保持状态。",
            "RS latch 是最基本的存储单元；加时钟控制的 D latch 在 clock 有效时透明。",
            "触发器（flip-flop）在时钟边沿采样，常用于寄存器。",
            "寄存器由多个触发器组成，可在同一时钟沿保存一个机器字。"
          ]
        },
        {
          title: "从门到有限状态机",
          source: "Ch3 slides",
          points: [
            "有限状态机由状态寄存器与组合逻辑组成，输出由当前状态和输入决定。",
            "状态图描述状态与转移条件，状态表把转移写成真值表。",
            "时钟周期决定状态更新的节奏；组合延迟必须小于时钟周期。"
          ]
        }
      ],
      pitfalls: [
        "把 decoder 的有效输出数当成输入数。",
        "混淆 latch（电平透明）与 flip-flop（边沿触发）。",
        "认为组合逻辑可以保存状态。",
        "忽略反馈是存储元件保持状态的必要条件。"
      ],
      glossary: [
        { term: "gate", meaning: "实现基本布尔运算的电路元件。" },
        { term: "decoder", meaning: "n 输入对应 2ⁿ 输出的组合逻辑，每次仅一个输出有效。" },
        { term: "mux", meaning: "按 select 信号从多路输入中选择一路输出。" },
        { term: "latch", meaning: "电平敏感、可保持一位状态的存储元件。" },
        { term: "flip-flop", meaning: "边沿触发、用于寄存器的存储元件。" },
        { term: "finite state machine", meaning: "由状态寄存器与组合逻辑构成的状态转移系统。" }
      ],
      quick: ["组合逻辑无记忆，时序逻辑有反馈。", "n→2ⁿ decoder；mux 需要 log₂m 条 select。", "latch 电平敏感，flip-flop 边沿触发。", "全加器 = 两个半加器 + OR。"]
    },
    {
      id: "ch4",
      number: "04",
      title: "冯·诺依曼模型",
      englishTitle: "The von Neumann Model",
      lecture: "Chapter 4",
      chapter: "Chapter 4",
      summary: "理解存储器、处理单元、控制单元与输入输出的分工，以及指令周期的六个阶段。",
      source: "Patt_IntrotoComputing_3e_Ch004_Option2_LecturePPT",
      sections: [
        {
          title: "存储器组织",
          source: "Ch4 slides",
          points: [
            "内存由可寻址的存储单元组成；addressability 是每个地址对应的位数（LC-3 为 16 位）。",
            "n 位地址空间有 2ⁿ 个地址；16 位地址空间共有 65536 个位置。",
            "MAR 保存要访问的地址，MDR 保存读出或写入的数据。",
            "地址空间、地址ability 与总容量是三个不同概念，不能混为一谈。"
          ]
        },
        {
          title: "处理单元与控制单元",
          source: "Ch4 slides",
          points: [
            "处理单元包含 ALU 与寄存器；ALU 完成算术与逻辑运算，字长（word length）是它通常处理的位数。",
            "控制单元协调各部件，包含 PC 与 IR。",
            "PC 保存下一条要执行指令的地址；IR 保存当前正在执行的指令。",
            "控制单元产生控制信号，决定数据在寄存器、ALU 与内存之间的流动。"
          ]
        },
        {
          title: "指令周期",
          source: "Ch4 slides",
          points: [
            "FETCH：用 PC 取指令到 IR，并递增 PC（指向下一条指令）。",
            "DECODE：解析 opcode，确定操作与操作数。",
            "EVALUATE ADDRESS：计算内存操作数地址；不需要访存的指令可跳过。",
            "FETCH OPERANDS / EXECUTE / STORE RESULT：取操作数、执行运算、写回结果。",
            "各阶段可能需要不同数量的时钟周期；中断检测通常发生在指令边界。"
          ]
        },
        {
          title: "ISA 与机器指令",
          source: "Ch4 slides",
          points: [
            "ISA 规定指令格式、寄存器、寻址方式、数据类型与 I/O 接口。",
            "opcode 决定操作；操作数个数由 opcode 与指令格式决定。",
            "机器指令是二进制编码，汇编指令是它的可读助记形式，二者一一对应。",
            "同一汇编程序换到不同 ISA 必须重新汇编，二进制通常不能直接跨平台运行。"
          ]
        }
      ],
      pitfalls: [
        "把 addressability 与地址空间大小混淆。",
        "认为 PC 保存当前指令地址；实际上取指后它指向下一条。",
        "认为所有指令都需要 EVALUATE ADDRESS 阶段。",
        "把汇编语言与机器语言当成两种完全无关的语言。"
      ],
      glossary: [
        { term: "MAR", meaning: "Memory Address Register，保存当前访存地址。" },
        { term: "MDR", meaning: "Memory Data Register，保存读出或写入的数据。" },
        { term: "PC", meaning: "Program Counter，保存下一条指令的地址。" },
        { term: "IR", meaning: "Instruction Register，保存当前指令。" },
        { term: "addressability", meaning: "每个内存地址所对应的位数。" },
        { term: "instruction cycle", meaning: "取指、译码、算地址、取操作数、执行、写回的过程。" }
      ],
      quick: ["PC 指向下一条指令。", "MAR 放地址，MDR 放数据。", "16 位地址空间 = 65536 个地址。", "不是每条指令都有 EVALUATE ADDRESS。"]
    },
    {
      id: "ch5",
      number: "05",
      title: "LC-3 指令集",
      englishTitle: "The LC-3",
      lecture: "Chapter 5",
      chapter: "Chapter 5",
      summary: "掌握 LC-3 的 16 位 ISA、八个寄存器、指令格式、寻址方式与条件码，能读写并分析汇编程序。",
      source: "Patt_IntrotoComputing_3e_Ch005_Option2_LecturePPT",
      sections: [
        {
          title: "LC-3 基本结构",
          source: "Ch5 slides",
          points: [
            "LC-3 是 16 位机器：字长 16 位，地址 16 位，内存 65536 个 16 位单元。",
            "共有 8 个通用寄存器 R0–R7，其中 R6 常作栈指针，R7 保存子程序返回地址。",
            "条件码 N、Z、P 记录最近一次写入寄存器的结果状态，供 BR 使用。",
            "内存映射 I/O 地址位于 xFE00–xFFFF。"
          ]
        },
        {
          title: "指令格式与寻址",
          source: "Ch5 slides",
          points: [
            "ADD/AND 支持寄存器寻址与 5 位立即数（imm5），立即数需符号扩展。",
            "LD/ST 使用 PC-relative 9 位偏移；LDI/STI 再间接访存一次；LDR/STR 使用 base+offset（6 位偏移）。",
            "LEA 把计算出的地址装入寄存器，不访问内存。",
            "JMP 使用基址寄存器；JSR 使用 11 位 PC 相对偏移，JSRR 使用基址寄存器。",
            "BR 根据条件码决定是否跳转，n/z/p 可组合。"
          ]
        },
        {
          title: "数据移动与算术",
          source: "Ch5 slides",
          points: [
            "ADD 只能做加法；减法通过加上操作数的补码实现（取反加 1）。",
            "NOT 是按位取反；AND 常用于清零（与 0）和掩码（与 1 保留）。",
            "LD/ST 的偏移范围有限；超过范围时要借助 LEA 或间接寻址。",
            "PC 相对寻址让代码可重定位，但目标必须在 ±256 字范围内。"
          ]
        },
        {
          title: "程序分析示例",
          source: "Ch5 slides",
          points: [
            "读程序先找数据段与循环控制变量，再判断循环体在做什么。",
            "常见模式：LDR 遍历数组、ADD 计数、BR 控制循环、STI 保存结果。",
            "移位与加法可实现乘法；掩码与 BRz 可测试某一位。",
            "符号表与机器码题要先确定每条指令的地址与偏移。"
          ]
        }
      ],
      pitfalls: [
        "忘记 imm5 只有 5 位，范围是 −16 到 15。",
        "把 LDI 与 LDR 的访存次数混淆。",
        "计算 PC 相对偏移时用指令地址而不是 PC+1。",
        "认为 LEA 会读取内存内容。"
      ],
      glossary: [
        { term: "opcode", meaning: "指令中表示操作类型的字段。" },
        { term: "PC-relative", meaning: "以 PC 为基准加偏移的寻址方式。" },
        { term: "base+offset", meaning: "以基址寄存器内容加偏移的寻址方式。" },
        { term: "condition codes", meaning: "N/Z/P 三个状态位，反映最近结果。" },
        { term: "LDI", meaning: "间接加载：先取地址，再按该地址取数据。" },
        { term: "LEA", meaning: "把计算出的地址装入寄存器，不访存。" }
      ],
      quick: ["8 个寄存器，16 位字长。", "R7 存返回地址，R6 常作栈指针。", "LD 偏移 9 位，LDR 偏移 6 位。", "LEA 不算访存，LDI 访存两次。"]
    },
    {
      id: "ch6",
      number: "06",
      title: "程序设计",
      englishTitle: "Programming",
      lecture: "Chapter 6",
      chapter: "Chapter 6",
      summary: "把问题拆成算法与步骤，用 LC-3 实现循环、分支、数组遍历与调试，是考试中代码分析题的核心。",
      source: "Patt_IntrotoComputing_3e_Ch006_Option2_LecturePPT",
      sections: [
        {
          title: "问题求解流程",
          source: "Ch6 slides",
          points: [
            "先明确输入、输出与约束，再设计算法，最后才写指令。",
            "伪代码或流程图帮助在远离语法细节的层面验证逻辑。",
            "逐步细化（stepwise refinement）把大步骤拆成可实现的 LC-3 指令序列。",
            "测试用例要覆盖边界：空输入、单元素、最大值、负值。"
          ]
        },
        {
          title: "循环与分支模式",
          source: "Ch6 slides",
          points: [
            "循环三要素：初始化、循环条件、更新；LC-3 常用计数器加 BRp/BRn 实现。",
            "先判断后执行（while）与先执行后判断（do-while）在 LC-3 中只差判断位置。",
            "多路分支可用连续比较或跳转表实现。",
            "条件码在写入寄存器后更新，注意不要被中间的 AND/ADD 破坏。"
          ]
        },
        {
          title: "数组与字符串处理",
          source: "Ch6 slides",
          points: [
            "数组遍历用指针寄存器加偏移，LDR 读取，指针递增。",
            "字符串以 x0000 结尾；逐字符处理直到读到 0。",
            "计数、求和、查找最大值都是“初始化 + 遍历 + 更新”的变体。",
            "ASCII 数字转数值要减 x30；输出数字要加 x30。"
          ]
        },
        {
          title: "调试方法",
          source: "Ch6 slides",
          points: [
            "单步执行观察 PC、寄存器与条件码的变化。",
            "设置断点，把程序切成可验证的小段。",
            "用 watch 监视关键内存位置，定位何时被错误改写。",
            "先验证最小输入，再逐步扩大；不要一上来就跑完整数据。"
          ]
        }
      ],
      pitfalls: [
        "循环变量更新放在错误位置，导致死循环或少执行一次。",
        "遍历数组时忘记移动指针。",
        "把字符串结尾的 x0000 当成普通字符处理。",
        "只测正常输入，忽略边界与负数。"
      ],
      glossary: [
        { term: "algorithm", meaning: "把输入转换为输出的有限步骤。" },
        { term: "pseudocode", meaning: "不依赖具体语法的算法描述。" },
        { term: "stepwise refinement", meaning: "把大步骤逐步拆成更小步骤的方法。" },
        { term: "breakpoint", meaning: "让程序暂停以便检查状态的调试手段。" },
        { term: "watch", meaning: "监视变量或内存位置变化的调试功能。" }
      ],
      quick: ["先算法后指令。", "循环 = 初始化 + 条件 + 更新。", "字符串以 x0000 结束。", "调试先小输入，再扩规模。"]
    },
    {
      id: "ch7",
      number: "07",
      title: "汇编语言与汇编器",
      englishTitle: "Assembly Language",
      lecture: "Chapter 7",
      chapter: "Chapter 7",
      summary: "理解汇编指令、伪指令、两遍汇编、符号表、地址计算与链接，能完成符号表和机器码题。",
      source: "Patt_IntrotoComputing_3e_Ch007_Option2_LecturePPT",
      sections: [
        {
          title: "汇编与机器码",
          source: "Ch7 slides",
          points: [
            "汇编语言用助记符表示 opcode，用标签表示地址，用伪指令描述数据与布局。",
            "每条汇编指令对应一条机器指令；伪指令不产生指令，只影响汇编过程或数据布局。",
            "汇编器把符号地址解析成数值，再按指令格式编码。",
            "汇编语言仍与具体 ISA 绑定，跨平台需重新汇编。"
          ]
        },
        {
          title: "两遍汇编与符号表",
          source: "Ch7 slides",
          points: [
            "第一遍扫描：维护 location counter，记录每个标签的地址，建立符号表。",
            "第二遍扫描：用符号表解析操作数，生成机器码。",
            "前向引用（先使用后定义）依赖第一遍建立的符号表。",
            "同一符号不能重复定义；未定义符号会在汇编时报错。"
          ]
        },
        {
          title: "常用伪指令",
          source: "Ch7 slides",
          points: [
            ".ORIG 设置程序起始地址；.END 结束汇编，不等于运行时 HALT。",
            ".FILL 分配一个并填入初值；.BLKW 预留若干字；.STRINGZ 存放以 0 结尾的字符串。",
            ".EXTERNAL 声明符号在其他模块中定义。",
            "伪指令不是 CPU 指令，运行时不会执行它们。"
          ]
        },
        {
          title: "链接与加载",
          source: "Ch7 slides",
          points: [
            "链接器把多个目标模块合并，解析外部符号并重定位地址。",
            "加载器把可执行文件放入内存并设置 PC。",
            ".EXTERNAL 让一个模块可以访问另一个模块的数据或子程序。",
            "数据不必与访问它的指令位于同一模块。"
          ]
        }
      ],
      pitfalls: [
        "把 .END 当成运行时的 HALT。",
        "以为第二遍才建立符号表；符号地址在第一遍确定。",
        "计算分支偏移时忘记相对的是 PC+1。",
        "把 .STRINGZ 的结尾 0 漏掉。"
      ],
      glossary: [
        { term: "assembler", meaning: "把汇编语言翻译成机器码的工具。" },
        { term: "symbol table", meaning: "记录标签与地址对应关系的表。" },
        { term: "location counter", meaning: "汇编时跟踪当前地址的计数器。" },
        { term: "pseudo-op", meaning: "不生成机器指令、只指导汇编的伪指令。" },
        { term: "linker", meaning: "合并目标模块并解析外部符号的工具。" },
        { term: "relocation", meaning: "链接时调整地址引用的过程。" }
      ],
      quick: ["第一遍建符号表，第二遍生成机器码。", ".ORIG/.END/.FILL/.BLKW/.STRINGZ 都是伪指令。", ".END ≠ HALT。", "偏移相对 PC+1。"]
    },
    {
      id: "ch8",
      number: "08",
      title: "数据结构",
      englishTitle: "Data Structures",
      lecture: "Chapter 8",
      chapter: "Chapter 8",
      summary: "用 LC-3 实现数组、栈、队列与链表，理解顺序存储与链接存储的取舍以及递归的栈开销。",
      source: "Patt_IntrotoComputing_3e_Ch008_Option2_LecturePPT",
      sections: [
        {
          title: "数组与顺序存储",
          source: "Ch8 slides",
          points: [
            "数组元素在内存中连续存放，用基地址加偏移访问，随机访问 O(1)。",
            "插入/删除中间元素需要移动后续元素，代价 O(n)。",
            "数组长度固定，越界访问不会自动报错，可能破坏相邻数据。",
            "LC-3 用 LDR/STR 与指针寄存器遍历数组。"
          ]
        },
        {
          title: "栈",
          source: "Ch8 slides",
          points: [
            "栈是 LIFO 结构，只在栈顶插入与删除。",
            "LC-3 常用 R6 作栈指针；push 先减指针再写，pop 先读再增指针（具体约定取决于实现）。",
            "栈可用于保存寄存器、实现子程序调用与表达式求值。",
            "栈溢出是常见错误：push 太多或 pop 空栈。"
          ]
        },
        {
          title: "队列",
          source: "Ch8 slides",
          points: [
            "队列是 FIFO 结构，在队尾插入、队头删除。",
            "用数组实现时需要 head、tail 与元素个数；循环队列可复用空间。",
            "用链表实现时，入队修改 tail，出队修改 head。",
            "空队列与满队列的判断要区分，避免 head == tail 的歧义。"
          ]
        },
        {
          title: "链表与递归",
          source: "Ch8 slides",
          points: [
            "链表节点包含数据与指向下一节点的指针，插入/删除只需改指针，O(1)（已知位置）。",
            "链表不能随机访问，查找第 k 个元素需要 O(k)。",
            "递归调用使用栈保存返回地址与局部状态，递归深度过大会耗尽栈空间。",
            "选择数组还是链表，取决于访问模式、插入删除频率与内存碎片。"
          ]
        }
      ],
      pitfalls: [
        "栈的 push/pop 顺序写反。",
        "循环队列不保存元素个数，无法区分空与满。",
        "链表删除节点后忘记释放或更新前驱指针。",
        "认为链表查找也是 O(1)。"
      ],
      glossary: [
        { term: "array", meaning: "元素连续存放、支持下标随机访问的结构。" },
        { term: "stack", meaning: "后进先出的数据结构。" },
        { term: "queue", meaning: "先进先出的数据结构。" },
        { term: "linked list", meaning: "节点通过指针连接、非连续存放的结构。" },
        { term: "LIFO", meaning: "Last In First Out，后进先出。" },
        { term: "FIFO", meaning: "First In First Out，先进先出。" }
      ],
      quick: ["数组随机访问 O(1)，中间插入 O(n)。", "栈 LIFO，队列 FIFO。", "链表查找 O(k)，已知位置插入 O(1)。", "递归深度受栈空间限制。"]
    },
    {
      id: "ch9",
      number: "09",
      title: "输入输出、TRAP 与中断",
      englishTitle: "I/O, TRAP, and Interrupts",
      lecture: "Chapter 9",
      chapter: "Chapter 9",
      summary: "理解操作系统特权与优先级、内存映射 I/O、轮询、TRAP 系统调用、中断机制与 RTI。",
      source: "Patt_IntrotoComputing_3e_Ch009_Option2_LecturePPT",
      sections: [
        {
          title: "操作系统、特权与优先级",
          source: "Ch9 slides",
          points: [
            "OS 管理内存、I/O 与 CPU 等资源，目标是高效访问并防止程序互相破坏。",
            "privilege 决定软件能访问什么；supervisor mode 可执行特权指令、访问特权内存，user mode 不可以。",
            "priority 决定谁更紧急；LC-3 有 8 个优先级，用户程序为 0。",
            "PSR 保存特权位、优先级与条件码；R6 在两种模式下分别指向用户栈与系统栈。"
          ]
        },
        {
          title: "内存映射 I/O 与轮询",
          source: "Ch9 slides",
          points: [
            "LC-3 把 xFE00–xFFFF 留给设备寄存器，用 LD/ST 访问，这段地址是特权的。",
            "键盘：KBSR xFE00 的 bit15 是 ready，KBDR xFE02 存放 ASCII；读 KBDR 会清 ready。",
            "显示器：DSR xFE04 的 bit15 是 ready，DDR xFE06 接收要显示的字符。",
            "轮询（polling）不断读状态寄存器，直到 ready 位有效；实现简单但浪费 CPU。"
          ]
        },
        {
          title: "TRAP 系统调用",
          source: "Ch9 slides",
          points: [
            "TRAP 把控制权交给 OS 服务例程，用户程序无需了解设备寄存器细节。",
            "Trap Vector Table 位于 x0000–x00FF，每个向量存放服务例程起始地址。",
            "执行 TRAP 时硬件把 PSR 与 PC 压入系统栈，切换到 supervisor mode，再按向量跳转。",
            "RTI 从系统栈弹出 PSR 与 PC，必要时恢复用户栈指针。",
            "常用伪指令：GETC x20、OUT x21、PUTS x22、IN x23、HALT x25。"
          ]
        },
        {
          title: "中断驱动 I/O",
          source: "Ch9 slides",
          points: [
            "设备在需要服务时发出 INT 信号；KBSR/DSR 的 bit14 是中断使能位。",
            "只有优先级高于当前程序的请求才会被处理，多个请求取最高优先级。",
            "CPU 在指令边界检测 INT，保存 PC 与 PSR，按 8 位中断向量跳转到处理程序。",
            "中断向量表位于 x0100–x01FF；处理完用 RTI 返回。",
            "中断可嵌套；PSR 的 bit14 可全局屏蔽中断，但长时间关中断会丢失事件。"
          ]
        }
      ],
      pitfalls: [
        "把 KBSR 的 bit15（ready）与 bit14（interrupt enable）混淆。",
        "认为 TRAP 把返回地址存到 R7；TRAP 用系统栈，JSR 才用 R7。",
        "认为中断会打断一条指令的执行；实际在指令边界检测。",
        "把 .END 与 HALT 混为一谈。",
        "轮询代码中 LDI–BR–STI 序列被中断破坏，忘记临界区保护。"
      ],
      glossary: [
        { term: "supervisor mode", meaning: "可执行特权指令、访问特权内存的运行模式。" },
        { term: "PSR", meaning: "Processor Status Register，保存特权、优先级与条件码。" },
        { term: "memory-mapped I/O", meaning: "用内存地址访问设备寄存器的方式。" },
        { term: "polling", meaning: "CPU 反复读取状态寄存器等待设备就绪。" },
        { term: "TRAP", meaning: "转入 OS 服务例程的系统调用指令。" },
        { term: "interrupt", meaning: "设备主动通知 CPU 需要服务的机制。" },
        { term: "RTI", meaning: "从服务例程返回并恢复 PSR/PC 的指令。" }
      ],
      quick: ["KBSR bit15 = ready，bit14 = 中断使能。", "TRAP 用系统栈，JSR 用 R7。", "中断在指令边界检测。", "中断向量表 x0100–x01FF，TRAP 表 x0000–x00FF。"]
    }
  ]);
})();
