(function () {
  "use strict";

  StudyHub.registerCourseData("cps2390", "questions", (StudyHub.courseData.cps2390.questions || []).concat([
    {
      id: "cps2390-sim-01", unitId: "ch1", category: "courseware",
      stem: "在存储程序计算机中，程序和数据通常存放在哪里？",
      options: [
        { id: "a", text: "只存放在 CPU 的寄存器中" },
        { id: "b", text: "存放在同一存储器中，由 CPU 按地址访问" },
        { id: "c", text: "程序存磁盘，数据只能存内存" },
        { id: "d", text: "由输入设备直接执行" }
      ],
      answer: "b",
      explanation: "stored-program 思想的核心是程序与数据都以二进制形式存放在同一存储器中，靠地址区分访问对象。",
      source: "模拟题 · Ch1"
    },
    {
      id: "cps2390-sim-02", unitId: "ch2", category: "courseware",
      stem: "16 位补码整数可以表示的范围是：",
      options: [
        { id: "a", text: "0 到 65535" },
        { id: "b", text: "−32768 到 32767" },
        { id: "c", text: "−32767 到 32767" },
        { id: "d", text: "−65536 到 65535" }
      ],
      answer: "b",
      explanation: "n 位补码范围是 −2^(n−1) 到 2^(n−1)−1；n=16 时为 −32768 到 32767。",
      source: "模拟题 · Ch2"
    },
    {
      id: "cps2390-sim-03", unitId: "ch2", category: "courseware", type: "short",
      stem: "用 6 位补码表示 −15，二进制是什么？",
      reference: "110001",
      explanation: "15 = 001111；取反得 110000，再加 1 得 110001。最高位为 1，表示负数。",
      source: "模拟题 · Ch2"
    },
    {
      id: "cps2390-sim-04", unitId: "ch3", category: "courseware",
      stem: "一个 3-to-8 decoder 有 3 条输入线，正常情况下同一时刻有多少条输出有效？",
      options: [
        { id: "a", text: "1 条" },
        { id: "b", text: "2 条" },
        { id: "c", text: "3 条" },
        { id: "d", text: "8 条" }
      ],
      answer: "a",
      explanation: "decoder 把 n 位输入映射为 2^n 条输出，每次只有与输入编码对应的那一条输出为 1。",
      source: "模拟题 · Ch3"
    },
    {
      id: "cps2390-sim-05", unitId: "ch3", category: "courseware",
      stem: "关于 latch 与 flip-flop，下列说法正确的是：",
      options: [
        { id: "a", text: "latch 在时钟边沿采样，flip-flop 电平透明" },
        { id: "b", text: "latch 电平敏感，flip-flop 边沿触发" },
        { id: "c", text: "两者都没有存储能力" },
        { id: "d", text: "flip-flop 只能组合逻辑使用" }
      ],
      answer: "b",
      explanation: "latch 在使能电平期间透明；flip-flop 只在时钟边沿更新状态，因此更适合寄存器。",
      source: "模拟题 · Ch3"
    },
    {
      id: "cps2390-sim-06", unitId: "ch4", category: "courseware",
      stem: "Program Counter（PC）中保存的是：",
      options: [
        { id: "a", text: "当前正在执行指令的机器码" },
        { id: "b", text: "下一条将要执行指令的地址" },
        { id: "c", text: "最近一次运算的结果" },
        { id: "d", text: "栈顶元素的地址" }
      ],
      answer: "b",
      explanation: "取指阶段把 PC 指向的指令取入 IR 后，PC 会递增，指向下一条指令。",
      source: "模拟题 · Ch4"
    },
    {
      id: "cps2390-sim-07", unitId: "ch4", category: "courseware",
      stem: "指令周期中，计算内存操作数有效地址发生在哪个阶段？",
      options: [
        { id: "a", text: "FETCH" },
        { id: "b", text: "DECODE" },
        { id: "c", text: "EVALUATE ADDRESS" },
        { id: "d", text: "STORE RESULT" }
      ],
      answer: "c",
      explanation: "EVALUATE ADDRESS 阶段根据寻址方式计算访存地址；不需要访存的指令可以跳过该阶段。",
      source: "模拟题 · Ch4"
    },
    {
      id: "cps2390-sim-08", unitId: "ch5", category: "courseware",
      stem: "LC-3 的 LEA 指令会访问内存吗？",
      options: [
        { id: "a", text: "会，读取目标地址中的内容" },
        { id: "b", text: "不会，只把计算出的地址装入寄存器" },
        { id: "c", text: "会，写入目标地址" },
        { id: "d", text: "只在 supervisor mode 下访问" }
      ],
      answer: "b",
      explanation: "LEA 计算 PC 相对地址并写入 DR，不进行内存读或写；这是它与 LD 的关键区别。",
      source: "模拟题 · Ch5"
    },
    {
      id: "cps2390-sim-09", unitId: "ch6", category: "courseware",
      stem: "统计数组中偶数的个数，循环体最关键的步骤是：",
      options: [
        { id: "a", text: "每次把数组元素加 1" },
        { id: "b", text: "测试最低位是否为 0，是则计数加 1" },
        { id: "c", text: "把数组元素全部取反" },
        { id: "d", text: "只检查第一个元素" }
      ],
      answer: "b",
      explanation: "偶数的最低位为 0；用 AND 与 1 得到最低位，BRz 判断后更新计数器，再移动指针。",
      source: "模拟题 · Ch6"
    },
    {
      id: "cps2390-sim-10", unitId: "ch6", category: "courseware",
      stem: "ASCII 字符 '7' 的编码是 x37。要把它转换成数值 7，应：",
      options: [
        { id: "a", text: "加 x30" },
        { id: "b", text: "减 x30" },
        { id: "c", text: "取反" },
        { id: "d", text: "异或 xFF" }
      ],
      answer: "b",
      explanation: "数字字符 '0'–'9' 的 ASCII 编码连续，减去 '0' 的编码 x30 即得对应数值。",
      source: "模拟题 · Ch6"
    },
    {
      id: "cps2390-sim-11", unitId: "ch6", category: "courseware", type: "short",
      stem: "阅读以下伪代码，R0 最终等于多少？\nR0 = 0\nfor i = 1 to 5:\n    R0 = R0 + i",
      reference: "15",
      explanation: "累加 1+2+3+4+5 = 15；循环初始化、条件与更新三要素齐全。",
      source: "模拟题 · Ch6"
    },
    {
      id: "cps2390-sim-12", unitId: "ch6", category: "courseware",
      stem: "用 LC-3 实现 while 循环时，循环条件应在哪里测试？",
      options: [
        { id: "a", text: "循环体执行之后，且不再回到条件" },
        { id: "b", text: "循环体执行之前，条件不成立则跳出" },
        { id: "c", text: "只在程序结束时测试一次" },
        { id: "d", text: "由 TRAP 指令自动测试" }
      ],
      answer: "b",
      explanation: "while 是先判断后执行；LC-3 中在循环体前用 BR 条件跳出，循环体末尾跳回条件测试处。",
      source: "模拟题 · Ch6"
    },
    {
      id: "cps2390-sim-13", unitId: "ch6", category: "courseware",
      stem: "调试 LC-3 程序时，设置 breakpoint 的主要作用是：",
      options: [
        { id: "a", text: "让程序运行得更快" },
        { id: "b", text: "让程序在指定位置暂停，检查寄存器与内存" },
        { id: "c", text: "自动修复所有语法错误" },
        { id: "d", text: "把汇编代码转换成 C 代码" }
      ],
      answer: "b",
      explanation: "断点把程序切成可观察的小段，配合单步与 watch 定位状态何时出错。",
      source: "模拟题 · Ch6"
    },
    {
      id: "cps2390-sim-14", unitId: "ch6", category: "courseware", type: "short",
      stem: "字符串以 x0000 结尾。若从 x4000 开始依次存放 'A','B','C',x0000，程序逐字符计数直到读到 0，最终计数是多少？",
      reference: "3",
      explanation: "只统计 'A','B','C' 三个非零字符；x0000 是终止符，不计入长度。",
      source: "模拟题 · Ch6"
    },
    {
      id: "cps2390-sim-15", unitId: "ch7", category: "courseware",
      stem: "两遍汇编器中，符号表主要在哪一遍建立？",
      options: [
        { id: "a", text: "第一遍扫描" },
        { id: "b", text: "第二遍扫描" },
        { id: "c", text: "链接时" },
        { id: "d", text: "运行时" }
      ],
      answer: "a",
      explanation: "第一遍维护 location counter 并记录标签地址；第二遍用符号表解析操作数并生成机器码。",
      source: "模拟题 · Ch7"
    },
    {
      id: "cps2390-sim-16", unitId: "ch7", category: "courseware",
      stem: ".STRINGZ 伪指令会在字符串末尾额外放入一个什么值？",
      options: [
        { id: "a", text: "x20" },
        { id: "b", text: "x0A" },
        { id: "c", text: "x0000" },
        { id: "d", text: "xFF" }
      ],
      answer: "c",
      explanation: ".STRINGZ 生成以 0 结尾的字符串，程序可逐字符处理直到读到 x0000。",
      source: "模拟题 · Ch7"
    },
    {
      id: "cps2390-sim-17", unitId: "ch7", category: "courseware",
      stem: ".ORIG 伪指令的作用是：",
      options: [
        { id: "a", text: "指定程序在内存中的起始地址" },
        { id: "b", text: "在运行时把 PC 清零" },
        { id: "c", text: "声明一个外部符号" },
        { id: "d", text: "停止程序执行" }
      ],
      answer: "a",
      explanation: ".ORIG 告诉汇编器把后续代码与数据放到哪个起始地址，它不生成运行时指令。",
      source: "模拟题 · Ch7"
    },
    {
      id: "cps2390-sim-18", unitId: "ch7", category: "courseware", type: "short",
      stem: "若 .ORIG x3000 后第一条指令在 x3000，标签 LOOP 位于第 5 条指令处（每条指令占 1 个地址），LOOP 的地址是多少？",
      reference: "x3004",
      explanation: "从 x3000 起第 1 条是 x3000，第 5 条是 x3004。",
      source: "模拟题 · Ch7"
    },
    {
      id: "cps2390-sim-19", unitId: "ch7", category: "courseware",
      stem: "关于 .END 与 HALT，下列说法正确的是：",
      options: [
        { id: "a", text: ".END 生成 HALT 指令，运行时停止 CPU" },
        { id: "b", text: ".END 只告诉汇编器停止处理，运行时不会停 CPU" },
        { id: "c", text: "HALT 是伪指令，不生成机器码" },
        { id: "d", text: "两者完全等价" }
      ],
      answer: "b",
      explanation: ".END 是汇编伪指令；HALT 是 TRAP x25，运行时才停止机器。",
      source: "模拟题 · Ch7"
    },
    {
      id: "cps2390-sim-20", unitId: "ch7", category: "courseware",
      stem: ".EXTERNAL 伪指令的用途是：",
      options: [
        { id: "a", text: "声明某符号在其他模块中定义" },
        { id: "b", text: "把数据写入外部设备" },
        { id: "c", text: "让程序跳过外部中断" },
        { id: "d", text: "导出寄存器内容" }
      ],
      answer: "a",
      explanation: ".EXTERNAL 允许当前模块引用另一模块定义的符号，由链接器解析地址。",
      source: "模拟题 · Ch7"
    },
    {
      id: "cps2390-sim-21", unitId: "ch8", category: "courseware",
      stem: "LC-3 栈向低地址增长，push 一个元素时通常先：",
      options: [
        { id: "a", text: "R6 加 1，再写入" },
        { id: "b", text: "R6 减 1，再写入" },
        { id: "c", text: "先写入，再 R6 加 1" },
        { id: "d", text: "不需要移动 R6" }
      ],
      answer: "b",
      explanation: "栈向低地址增长时，push 先把栈指针减 1 腾出位置，再把数据写入新栈顶。",
      source: "模拟题 · Ch8"
    },
    {
      id: "cps2390-sim-22", unitId: "ch8", category: "courseware",
      stem: "队列的基本特征是：",
      options: [
        { id: "a", text: "后进先出" },
        { id: "b", text: "先进先出" },
        { id: "c", text: "随机访问" },
        { id: "d", text: "只能存一个元素" }
      ],
      answer: "b",
      explanation: "队列在队尾插入、队头删除，遵循 FIFO。",
      source: "模拟题 · Ch8"
    },
    {
      id: "cps2390-sim-23", unitId: "ch8", category: "courseware",
      stem: "已知链表中某节点的前驱指针，在该节点后插入一个新节点的时间复杂度是：",
      options: [
        { id: "a", text: "O(1)" },
        { id: "b", text: "O(log n)" },
        { id: "c", text: "O(n)" },
        { id: "d", text: "O(n²)" }
      ],
      answer: "a",
      explanation: "只需修改新节点与相邻节点的指针，不需要移动其他元素。",
      source: "模拟题 · Ch8"
    },
    {
      id: "cps2390-sim-24", unitId: "ch8", category: "courseware",
      stem: "与数组相比，链表的主要优势是：",
      options: [
        { id: "a", text: "支持 O(1) 随机访问" },
        { id: "b", text: "插入和删除不需要移动大量元素" },
        { id: "c", text: "一定更省内存" },
        { id: "d", text: "不需要指针" }
      ],
      answer: "b",
      explanation: "链表通过改指针完成插入删除；代价是不能随机访问，且每个节点要额外存指针。",
      source: "模拟题 · Ch8"
    },
    {
      id: "cps2390-sim-25", unitId: "ch8", category: "courseware",
      stem: "递归程序递归过深时最可能出现什么问题？",
      options: [
        { id: "a", text: "栈溢出" },
        { id: "b", text: "时钟停止" },
        { id: "c", text: "内存地址自动扩展" },
        { id: "d", text: "条件码被清空" }
      ],
      answer: "a",
      explanation: "每次递归都要在栈上保存返回地址与局部状态，深度过大会耗尽栈空间。",
      source: "模拟题 · Ch8"
    },
    {
      id: "cps2390-sim-26", unitId: "ch8", category: "courseware", type: "short",
      stem: "循环队列容量为 8，用 head、tail 与 count 记录状态。当 count = 8 时，队列处于什么状态？",
      reference: "满队列（full）",
      explanation: "保存元素个数可以区分空与满；count = 容量表示已满。",
      source: "模拟题 · Ch8"
    },
    {
      id: "cps2390-sim-27", unitId: "ch8", category: "courseware", type: "short",
      stem: "依次 push 1、2、3，再连续 pop 两次，第二次 pop 得到的值是多少？",
      reference: "2",
      explanation: "栈是 LIFO：第一次 pop 得 3，第二次 pop 得 2。",
      source: "模拟题 · Ch8"
    },
    {
      id: "cps2390-sim-28", unitId: "ch8", category: "courseware",
      stem: "在长度为 n 的单链表中查找某个值，最坏时间复杂度是：",
      options: [
        { id: "a", text: "O(1)" },
        { id: "b", text: "O(log n)" },
        { id: "c", text: "O(n)" },
        { id: "d", text: "O(n²)" }
      ],
      answer: "c",
      explanation: "链表不支持下标随机访问，必须从头逐个节点比较，最坏检查 n 个节点。",
      source: "模拟题 · Ch8"
    },
    {
      id: "cps2390-sim-29", unitId: "ch9", category: "courseware",
      stem: "LC-3 键盘状态寄存器 KBSR 的 bit 15 表示：",
      options: [
        { id: "a", text: "是否允许中断" },
        { id: "b", text: "是否有新的输入数据准备好" },
        { id: "c", text: "显示器是否就绪" },
        { id: "d", text: "当前是否为 supervisor mode" }
      ],
      answer: "b",
      explanation: "KBSR[15] 是 ready 位：为 1 表示 KBDR 中已有新字符；bit14 才是中断使能。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-30", unitId: "ch9", category: "courseware",
      stem: "LC-3 键盘数据寄存器 KBDR 的地址是：",
      options: [
        { id: "a", text: "xFE00" },
        { id: "b", text: "xFE02" },
        { id: "c", text: "xFE04" },
        { id: "d", text: "xFE06" }
      ],
      answer: "b",
      explanation: "KBSR = xFE00，KBDR = xFE02；DSR = xFE04，DDR = xFE06。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-31", unitId: "ch9", category: "courseware",
      stem: "显示器状态寄存器 DSR 的 bit 15 为 0 表示：",
      options: [
        { id: "a", text: "可以立即写入下一个字符" },
        { id: "b", text: "上一个字符尚未显示完，设备未就绪" },
        { id: "c", text: "显示器断电" },
        { id: "d", text: "中断被禁止" }
      ],
      answer: "b",
      explanation: "DSR[15] 是 ready 位；为 0 时 CPU 应继续轮询，不能写 DDR。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-32", unitId: "ch9", category: "courseware",
      stem: "LC-3 的 Trap Vector Table 位于哪段内存？",
      options: [
        { id: "a", text: "x0000–x00FF" },
        { id: "b", text: "x0100–x01FF" },
        { id: "c", text: "xFE00–xFFFF" },
        { id: "d", text: "x3000–x3FFF" }
      ],
      answer: "a",
      explanation: "Trap 向量表在 x0000–x00FF；中断向量表在 x0100–x01FF；设备寄存器在 xFE00 起。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-33", unitId: "ch9", category: "courseware",
      stem: "TRAP 与 JSR 的一个关键区别是：",
      options: [
        { id: "a", text: "TRAP 把返回地址存入 R7，JSR 用栈" },
        { id: "b", text: "TRAP 通过向量表进入 OS 例程并用系统栈，JSR 用 R7 保存返回地址" },
        { id: "c", text: "JSR 不能跳转" },
        { id: "d", text: "两者完全一样" }
      ],
      answer: "b",
      explanation: "TRAP 用于系统调用，经 Trap Vector Table 转入 supervisor mode，返回地址压系统栈；JSR/JSRR 把返回地址放 R7。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-34", unitId: "ch9", category: "courseware",
      stem: "RTI 指令执行时会：",
      options: [
        { id: "a", text: "只把 PC 加 1" },
        { id: "b", text: "从系统栈弹出 PSR 与 PC，恢复被中断程序" },
        { id: "c", text: "把 R7 写入 PC" },
        { id: "d", text: "关闭所有中断" }
      ],
      answer: "b",
      explanation: "RTI 弹出 PSR 与 PC；若从 supervisor 返回 user，还会换回用户栈指针。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-35", unitId: "ch9", category: "courseware",
      stem: "LC-3 中设备要产生中断请求，除了 ready 位有效外，还需要：",
      options: [
        { id: "a", text: "KBSR/DSR 的 bit 14（中断使能位）为 1" },
        { id: "b", text: "KBSR 的 bit 15 清零" },
        { id: "c", text: "PSR 的 bit 15 为 1" },
        { id: "d", text: "R7 为 0" }
      ],
      answer: "a",
      explanation: "中断信号由 ready 位与中断使能位相与产生；bit14 = 1 才允许该设备发中断。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-36", unitId: "ch9", category: "courseware",
      stem: "CPU 在什么时候检测中断信号？",
      options: [
        { id: "a", text: "每条指令执行到一半时" },
        { id: "b", text: "指令边界，即一条指令完成之后、下一条取指之前" },
        { id: "c", text: "只在程序结束时" },
        { id: "d", text: "只在 TRAP 指令执行时" }
      ],
      answer: "b",
      explanation: "中断不会打断一条指令的执行；CPU 在指令边界检测 INT，保证指令原子完成。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-37", unitId: "ch9", category: "courseware",
      stem: "键盘中断优先级为 4，电源故障为 6。两者同时请求时，CPU 先处理：",
      options: [
        { id: "a", text: "键盘" },
        { id: "b", text: "电源故障" },
        { id: "c", text: "随机选择" },
        { id: "d", text: "两者都不处理" }
      ],
      answer: "b",
      explanation: "数字越大优先级越高；6 > 4，因此先处理电源故障。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-38", unitId: "ch9", category: "courseware",
      stem: "LC-3 中 xFE00–xFFFF 这段地址的用途是：",
      options: [
        { id: "a", text: "普通用户数据区" },
        { id: "b", text: "内存映射 I/O 设备寄存器" },
        { id: "c", text: "中断向量表" },
        { id: "d", text: "操作系统栈" }
      ],
      answer: "b",
      explanation: "该段地址映射到设备寄存器，访问是特权的，需要 supervisor mode。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-39", unitId: "ch9", category: "courseware",
      stem: "下列哪条指令属于特权指令，只能在 supervisor mode 执行？",
      options: [
        { id: "a", text: "ADD" },
        { id: "b", text: "LD" },
        { id: "c", text: "HALT（TRAP x25）" },
        { id: "d", text: "BR" }
      ],
      answer: "c",
      explanation: "HALT 通过 TRAP 进入 OS 服务例程停止时钟，属于特权操作；普通算术与分支不是特权指令。",
      source: "模拟题 · Ch9"
    },
    {
      id: "cps2390-sim-40", unitId: "ch9", category: "courseware",
      stem: "与轮询相比，中断驱动 I/O 的主要优点是：",
      options: [
        { id: "a", text: "硬件更简单，不需要状态寄存器" },
        { id: "b", text: "CPU 不必反复空转等待，可并行做其他计算" },
        { id: "c", text: "永远不会丢失数据" },
        { id: "d", text: "不需要操作系统" }
      ],
      answer: "b",
      explanation: "轮询让 CPU 在 ready 位上空转；中断让设备主动通知 CPU，把等待时间用于有效计算。",
      source: "模拟题 · Ch9"
    }
  ]));
})();
