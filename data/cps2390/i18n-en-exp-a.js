(function () {
  "use strict";

  const pack = {
    /* ---------- Final Exam Winter 2024 (Zhang) · T/F ---------- */
    "cps2390-fin24-tf-01": { en: { explanation: "False. The processing unit exchanges data with memory through the MAR (address) and the MDR (data); there is no 'Memory Status Register'." } },
    "cps2390-fin24-tf-02": { en: { explanation: "True. ADD takes its operands from registers or a 5-bit immediate, so no effective memory address is computed and the EVALUATE ADDRESS phase is skipped." } },
    "cps2390-fin24-tf-03": { en: { explanation: "False. Bit 15 of KBSR is the ready bit, set by the keyboard when a character is available; the interrupt-enable bit is bit 14." } },
    "cps2390-fin24-tf-04": { en: { explanation: "False. A module can reference data defined in another module by declaring the symbol .EXTERNAL, and the linker resolves the reference." } },
    "cps2390-fin24-tf-05": { en: { explanation: "False. DSR[15] = 0 means the display is not ready, so the CPU must keep waiting before writing an ASCII code to DDR." } },
    "cps2390-fin24-tf-06": { en: { explanation: "True per the answer key: TRAP saves the address of the instruction following it (the return address) before the PC is loaded with the starting address of the service routine." } },
    "cps2390-fin24-tf-07": { en: { explanation: "False. The LC-3 uses memory-mapped I/O: device registers are accessed with ordinary LD/ST instructions, so there are no special I/O instructions." } },
    "cps2390-fin24-tf-08": { en: { explanation: "True. The LC-3 stack grows toward lower addresses, so pushing an element that occupies two locations first decrements R6 by 2." } },
    "cps2390-fin24-tf-09": { en: { explanation: "True. An interrupt is a signal the device sends to the CPU requesting service; polling instead has the CPU repeatedly test the ready bit." } },
    "cps2390-fin24-tf-10": { en: { explanation: "False. JSR uses an 11-bit PC-relative offset (about +1023/−1024); the +511/−512 range belongs to 9-bit offsets such as LD and BR." } },

    /* ---------- Final Exam Winter 2024 (Zhang) · MCQ ---------- */
    "cps2390-fin24-mc-01": { en: { explanation: "The return address is the next instruction, x4232 + 1 = x4233, which is what the key loads into R7." } },
    "cps2390-fin24-mc-02": { en: { explanation: "A 16-bit address space only fixes the number of locations (2^16); addressability, the number of bits stored per location, is not given, so it cannot be determined." } },
    "cps2390-fin24-mc-03": { en: { explanation: "The Decode phase interprets the opcode field, which determines the operation to perform and the remaining phases." } },
    "cps2390-fin24-mc-04": { en: { explanation: "LDR must access memory to fetch its operand, whereas JMP only loads the PC, so LDR needs more machine cycles." } },
    "cps2390-fin24-mc-05": { en: { explanation: "JSRR loads the PC from the base register, so PC becomes x6000, while R7 receives the return address x3003." } },
    "cps2390-fin24-mc-06": { en: { explanation: "The interrupt request is the AND of the ready bit (bit 15) and the interrupt-enable bit (bit 14) in KBSR." } },
    "cps2390-fin24-mc-07": { en: { explanation: "With A[15:13] fixed at 111, the remaining 13 bits are free, giving 2^13 = 8192 memory-mapped I/O addresses." } },
    "cps2390-fin24-mc-08": { en: { explanation: "If the ready bit is never checked, KBDR still holds the previous character, so the program keeps reading the same key." } },
    "cps2390-fin24-mc-09": { en: { explanation: "TRAP x23 returns the ASCII code of the typed digit; xFFD0 is the two's complement of −x0030, which subtracts the '0' template and leaves the numeric value." } },
    "cps2390-fin24-mc-10": { en: { explanation: "The PC is incremented during the FETCH phase, right after the instruction is moved into the IR." } },

    /* ---------- Midterm Fall 2024 (Zhang) · T/F ---------- */
    "cps2390-mid24-tf-01": { en: { explanation: "False. 16 bits always give 2^16 distinct bit patterns; signed versus unsigned only shifts the range, it does not increase the number of representable values." } },
    "cps2390-mid24-tf-02": { en: { explanation: "True. Adding a two's complement number to itself multiplies it by 2, which equals a left shift by one with a 0 inserted; an unchanged sign bit means no overflow." } },
    "cps2390-mid24-tf-03": { en: { explanation: "True. A storage element must feed its output back to its input so the state can be retained; purely combinational logic cannot remember a value." } },
    "cps2390-mid24-tf-04": { en: { explanation: "True. A decoder is one-hot: exactly one of the 2^n outputs is asserted for each input combination, so two outputs cannot be high at once." } },
    "cps2390-mid24-tf-05": { en: { explanation: "False. Addressability is the number of bits stored at each address; it says nothing about how many address bits (and hence locations) the memory has." } },
    "cps2390-mid24-tf-06": { en: { explanation: "True. The processing unit places the address on the MAR and transfers data through the MDR, which is the interface to memory." } },
    "cps2390-mid24-tf-07": { en: { explanation: "False. Without input devices no program or data can enter, and without output the results cannot be observed, so I/O is essential." } },
    "cps2390-mid24-tf-08": { en: { explanation: "False. LD uses PC-relative addressing, so it must compute the effective address and therefore does need the EVALUATE ADDRESS phase." } },
    "cps2390-mid24-tf-09": { en: { explanation: "False. The symbol table is built during the first pass; the second pass only looks up symbols to resolve addresses." } },
    "cps2390-mid24-tf-10": { en: { explanation: "True. Each opcode has its own instruction format, so the number and kind of operands required vary with the opcode." } },
    "cps2390-mid24-tf-11": { en: { explanation: "False. .ORIG sets the assembler's location counter (where to place the code), not the run-time PC." } },
    "cps2390-mid24-tf-12": { en: { explanation: "False. The interrupt-enable bit is bit 14 of KBSR, not KBDR; KBDR only holds the character code." } },
    "cps2390-mid24-tf-13": { en: { explanation: "True per the answer key: aligning the opcode, operands and comments in columns is the conventional, readable way to write LC-3 assembly." } },
    "cps2390-mid24-tf-14": { en: { explanation: "False. A module may access data in another module by declaring the symbol .EXTERNAL, and the linker resolves it." } },
    "cps2390-mid24-tf-15": { en: { explanation: "False. DSR[15] = 0 means the display is not ready, so the CPU must wait before sending an ASCII code." } },
    "cps2390-mid24-tf-16": { en: { explanation: "False. TRAP does not save the return address in R0; it is pushed onto the supervisor stack (JSR is the instruction that uses R7)." } },
    "cps2390-mid24-tf-17": { en: { explanation: "False. The LC-3 uses memory-mapped I/O and accesses device registers with ordinary LD/ST instructions." } },
    "cps2390-mid24-tf-18": { en: { explanation: "False. The LC-3 stack grows toward lower addresses, so a push decrements R6 by 2 rather than incrementing it." } },
    "cps2390-mid24-tf-19": { en: { explanation: "False. JSR has only an 11-bit PC-relative offset (about ±1K locations), so reaching an arbitrary address requires JSRR." } },

    /* ---------- Midterm Fall 2024 (Zhang) · MCQ ---------- */
    "cps2390-mid24-mc-01": { en: { explanation: "The return address is the next instruction, x4200 + 1 = x4201." } },
    "cps2390-mid24-mc-02": { en: { explanation: "LDR R0, R6, #0 reads the word at the address in R6, i.e. the value at the top of the stack." } },
    "cps2390-mid24-mc-03": { en: { explanation: "Keyed answer STR: the 6-bit offset is added to a base register that can already point far from the instruction, so a location #1000 words away is reachable (LD/LEA have only a 9-bit offset)." } },
    "cps2390-mid24-mc-04": { en: { explanation: "A phase may take zero to some finite number of clock cycles; for example, instructions that do not access memory skip the EVALUATE ADDRESS phase." } },
    "cps2390-mid24-mc-05": { en: { explanation: "JSRR stores the address of the next instruction, x4002 + 1 = x4003, in R7 while loading the PC from R4." } },
    "cps2390-mid24-mc-06": { en: { explanation: "The interrupt request is the AND of the ready bit (bit 15) and the interrupt-enable bit (bit 14) in KBSR." } },
    "cps2390-mid24-mc-07": { en: { explanation: "With A[15:12] fixed at 1111, the remaining 12 bits are free, giving 2^12 = 4096 memory-mapped I/O addresses." } },
    "cps2390-mid24-mc-08": { en: { explanation: "Writing to KBDR without checking ready can overwrite a character the program has not read yet, so typed input can be lost." } },
    "cps2390-mid24-mc-09": { en: { explanation: "imm5 holds −16..15 and #20 is out of range, so the assembler reports the error at assembly time." } },
    "cps2390-mid24-mc-10": { en: { explanation: ".STRINGZ appends x0000 as the terminating null so that string routines can detect the end of the string." } }
  };

  const d = StudyHub.courseData.cps2390;
  d.i18n = d.i18n || {};
  Object.keys(pack).forEach((id) => {
    d.i18n[id] = d.i18n[id] || {};
    d.i18n[id].en = Object.assign({}, d.i18n[id].en, pack[id].en);
  });
})();
