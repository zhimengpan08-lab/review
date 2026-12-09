(function () {
  "use strict";

  const pack = {
    "cps2390-mid17-tf-01": { en: { explanation: "Assembly code is tied to a specific ISA: a binary assembled for the Mac's ISA only runs on hardware implementing that ISA, so it must be reassembled for the PC's ISA to execute there." } },
    "cps2390-mid17-tf-02": { en: { explanation: "In 16-bit two's complement, 1111111111111111 is −1, the negative value closest to zero, whereas the smallest negative value is 1000000000000000 (−32768)." } },
    "cps2390-mid17-tf-03": { en: { explanation: "A latch is built so that Q and its complement Q' are always opposite, apart from the forbidden input combination that makes the state unpredictable." } },
    "cps2390-mid17-tf-04": { en: { explanation: "Addressability is independent of the number of address bits; an 8-bit address space can be word-addressable just as easily as byte-addressable." } },
    "cps2390-mid17-tf-05": { en: { explanation: "ASCII also defines control codes such as line feed and bell that have no printable glyph and no dedicated key, so not every code maps to a visible character." } },
    "cps2390-mid17-tf-06": { en: { explanation: "JSR uses an 11-bit PC-relative offset, reaching only about ±1024 words from the PC; only JSRR can jump to any address held in a register." } },
    "cps2390-mid17-tf-07": { en: { explanation: "LDR needs an EVALUATE ADDRESS phase to compute base + offset, but under this course's phase definition it has no separate EXECUTE phase, so the keyed answer is False." } },
    "cps2390-mid17-tf-08": { en: { explanation: "A basic encoder does not require its inputs to be mutually exclusive; asserting several inputs simply ORs their codes, while a priority encoder outputs the highest-priority one." } },
    "cps2390-mid17-tf-09": { en: { explanation: "KBDR holds the ASCII code of the pressed key, not a two's complement numeric value of that key." } },
    "cps2390-mid17-tf-10": { en: { explanation: "Reserving addresses with A[15:14]=11 uses only one quarter of the space; the remaining 00, 01 and 10 groups give 3 × 2^14 word-addressable memory locations, not 2^14." } },
    "cps2390-mid17-tf-11": { en: { explanation: "HALT (TRAP x25) clears the clock-enable bit in MCR, stopping the machine, and no ordinary instruction can turn the clock back on." } },
    "cps2390-mid17-tf-12": { en: { explanation: "In KBSR, bit 15 is the ready bit; the interrupt-enable bit is bit 14, so setting bit 15 does not enable interrupt-driven input." } },
    "cps2390-mid17-tf-13": { en: { explanation: ".END only tells the assembler to stop processing and generates no machine code; stopping execution at run time requires TRAP x25 (HALT)." } },
    "cps2390-mid17-tf-14": { en: { explanation: "The interrupt signal is tested at an instruction boundary, which this exam's key places in STORE RESULT, so the current instruction always completes and the check is not part of EXECUTE." } },
    "cps2390-mid17-tf-15": { en: { explanation: "The location counter is internal assembler state used to assign addresses during translation; it does not exist as a device during program execution." } },
    "cps2390-mid17-tf-16": { en: { explanation: "Data registers hold the data transferred between the device and the computer, while status and control registers hold information about the device." } },
    "cps2390-mid17-tf-17": { en: { explanation: "A device signaling the processor when it needs attention is an interrupt; polling is the opposite, with the CPU repeatedly reading the status register." } },
    "cps2390-mid17-tf-18": { en: { explanation: "HALT is TRAP x25, and its service routine clears the clock-enable bit of MCR, which stops the clock." } },
    "cps2390-mid17-tf-19": { en: { explanation: "Both transfer control and save a return address, but JSR is an ordinary subroutine call that saves the link in R7, whereas TRAP enters an OS service routine through the vector table." } },
    "cps2390-mid17-tf-20": { en: { explanation: "R7 holds the linkage (return address) back to the caller, so overwriting it without saving it leaves RET with no valid address to return to." } },

    "cps2390-mid17-mc-01": { en: { explanation: "BRnzp branches unconditionally but computes its target from a PC-relative offset, while JMP takes its target from a register, so none of the choices performs the exact same function." } },
    "cps2390-mid17-mc-02": { en: { explanation: "A 1-bit full adder needs several gates including XOR, AND and OR, whereas a 1-bit multiplier is just a single AND gate, so circuit A has more gates." } },
    "cps2390-mid17-mc-03": { en: { explanation: "An m-input multiplexer needs log2(m) select lines to encode which of the m inputs is routed to the output." } },
    "cps2390-mid17-mc-04": { en: { explanation: "An RS latch has feedback that lets it hold a state, while a mux, a NAND gate and a decoder are all purely combinational circuits with no storage." } },
    "cps2390-mid17-mc-05": { en: { explanation: "JSRR loads PC with the contents of the base register, so with R3 = x5000 the PC becomes x5000 after execution." } },
    "cps2390-mid17-mc-06": { en: { explanation: "Branch and jump instructions compute the new target and write it into PC during the EXECUTE phase." } },
    "cps2390-mid17-mc-07": { en: { explanation: "LDR must compute the effective address base + offset, while ADD and NOT only work on registers and JMP uses register contents directly." } },
    "cps2390-mid17-mc-08": { en: { explanation: "Under this exam's key the interrupt test is in STORE RESULT, which is equivalent to checking at the instruction boundary so the current instruction finishes first." } },
    "cps2390-mid17-mc-09": { en: { explanation: "The assembler builds its symbol table in the first pass, so A may be defined later in the program, and .EXTERNAL lets another module supply A, making both b and c true." } },
    "cps2390-mid17-mc-10": { en: { explanation: "Every instruction must first be fetched from memory, so the FETCH phase always accesses memory." } }
  };

  const d = StudyHub.courseData.cps2390;
  d.i18n = d.i18n || {};
  Object.keys(pack).forEach((id) => {
    d.i18n[id] = d.i18n[id] || {};
    d.i18n[id].en = Object.assign({}, d.i18n[id].en, pack[id].en);
  });
})();
