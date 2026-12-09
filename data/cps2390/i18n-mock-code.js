(function () {
  "use strict";

  const pack = {
    "cps2390-code-01": {
      en: {
        stem: `The LC-3 program below counts how many times the character read from the keyboard occurs in a string. Complete the instruction in the blank ______.

.ORIG x3000
      AND   R2, R2, #0    ; R2 = 0, counter
      LD    R3, PTR       ; R3 points to the string
      TRAP  x23           ; read a character from the keyboard into R0
      LDR   R1, R3, #0    ; R1 = first character
TEST  ADD   R4, R1, #-4   ; test for EOT (x04)
      BRz   OUTPUT
      NOT   R1, R1
      ADD   R1, R1, #1
      ADD   R1, R1, R0    ; compute R0 - R1
      ______              ; if not equal, get the next character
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
        explanation: "The NOT/ADD sequence computes R0 - R1. A nonzero result (Z=0) means the characters differ, so execution should jump to GETCHAR to read the next character; when they match, it falls through to ADD R2,R2,#1 and increments the counter."
      }
    },
    "cps2390-code-02": {
      en: {
        stem: "An LC-3 program uses R2 as a counter: it reads characters one by one from the string starting at x4000, compares each with the character read from the keyboard, increments R2 on a match, stops at x0000 (EOT), then adds x30 to R2 and prints it with TRAP x21. What does R2 represent when the program finishes?",
        reference: "The number of occurrences of the keyboard character in that string.",
        explanation: "R2 starts at 0 and is incremented once per match. The string ends with x0000, so after the loop R2 is the count of that character (the program only works for up to 9 occurrences)."
      }
    },
    "cps2390-code-03": {
      en: {
        stem: `The subroutine below sums an array of integers. Complete the blank ______ at the end of the loop.

ArraySum ST   R0, ASumR0
         ST   R1, ASumR1
         ST   R3, ASumR3
         AND  R2, R2, #0     ; clear the sum
         ADD  R1, R1, #0     ; check the element count
         BRnz ASDone         ; if <= 0, exit immediately
ASLoop   LDR  R3, R0, #0     ; load one element
         ADD  R2, R2, R3     ; add it to R2
         ADD  R0, R0, #1     ; point to the next element
         ADD  R1, R1, #-1    ; decrement the counter
         ______              ; continue while R1 > 0
ASDone   LD   R3, ASumR3
         LD   R1, ASumR1
         LD   R0, ASumR0
         RET
ASumR0   .BLKW 1
ASumR1   .BLKW 1
ASumR3   .BLKW 1`,
        reference: "BRp ASLoop",
        explanation: "R1 is decremented each iteration and the loop should stop at 0. BRp jumps back to ASLoop only while the result is positive (R1>0); using BRzp would add one extra element when R1=0."
      }
    },
    "cps2390-code-04": {
      en: {
        stem: "ArraySum saves R0, R1 and R3 at the start and restores them before RET. According to its comments and code, which register should the caller use for the starting address of the array, and which for the number of elements? Which register holds the computed sum?",
        reference: "R0 = starting address of the array, R1 = number of elements; the result (sum) is placed in R2.",
        explanation: "The comments state the inputs are R0 (pointer) and R1 (size) and the output is R2 (sum). The subroutine saves the registers it modifies and restores them before returning, following the callee-save convention."
      }
    },
    "cps2390-code-05": {
      en: {
        stem: `The subroutine below pushes R0 onto a stack whose pointer is R6. Complete the blank ______.

PUSH  ______            ; move the stack pointer to make room
      STR  R0, R6, #0   ; store R0 at the top of the stack
      RET`,
        reference: "ADD R6, R6, #-1",
        explanation: "The LC-3 stack grows toward lower addresses; push must first decrement R6 to get the new top-of-stack address, then store with STR. Otherwise the previous top-of-stack value would be overwritten."
      }
    },
    "cps2390-code-06": {
      en: {
        stem: `A queue uses R3 to point to the slot before the front and R4 to point to the rear. The code below removes and inserts elements. Complete the blank ______ in the insertion part.

; remove
ADD R3, R3, #1
LDR R0, R3, #0
; insert (put R0 at the rear)
ADD R4, R4, #1
______`,
        reference: "STR R0, R4, #0",
        explanation: "Insertion first advances the rear pointer R4 by one, then stores R0 at the new rear address with STR."
      }
    },
    "cps2390-code-07": {
      en: {
        stem: `The subroutine below compares two strings terminated by x0000. R5=0 if they are equal, R5=1 otherwise. Complete the blank ______.

STRCMP   ST   R0, SaveR0
         ST   R1, SaveR1
         ST   R2, SaveR2
         ST   R3, SaveR3
         AND  R5, R5, #0      ; assume equal
NEXTCHAR LDR  R2, R0, #0      ; character from string 1
         LDR  R3, R1, #0      ; character from string 2
         BRnp COMPARE
         ADD  R2, R2, #0
         BRz  DONE            ; both strings ended, equal
COMPARE  NOT  R2, R2
         ADD  R2, R2, #1
         ADD  R2, R2, R3      ; zero means the characters match
         ______               ; if not equal, go to FAIL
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
        explanation: "A nonzero R2-R3 (Z=0) means the current characters differ; BRnp jumps to FAIL and sets R5 to 1. When equal, execution continues with the next characters."
      }
    },
    "cps2390-code-08": {
      en: {
        stem: `The program below prints a string defined with .STRINGZ one character at a time. Complete the blank ______ in the loop.

.ORIG x3000
      LEA  R1, HELLO     ; R1 points to the string
LOOP  LDR  R0, R1, #0    ; load one character
      ______             ; if it is the null character (x0000), stop
      TRAP x21           ; print the character
      ADD  R1, R1, #1    ; point to the next character
      BR   LOOP
DONE  TRAP x25           ; HALT
HELLO .STRINGZ "Hello, World!"
      .END`,
        reference: "BRz DONE",
        explanation: "LDR loads the character into R0 and sets the condition codes. When x0000 is read, Z=1 and BRz DONE exits the loop; otherwise it prints the character and continues."
      }
    },
    "cps2390-code-09": {
      en: {
        stem: `The program below polls the keyboard and reads one character into R0. Complete the blank ______ that waits for the device to be ready.

START LDI R1, A        ; read KBSR
      ______           ; keep waiting until ready
      LDI R0, B        ; read KBDR
      BRnzp NEXT
A     .FILL xFE00      ; KBSR address
B     .FILL xFE02      ; KBDR address`,
        reference: "BRzp START",
        explanation: "Bit 15 of KBSR is the ready bit; when it is 1 the value is negative. BRzp jumps back to START while bit 15=0 (not ready); once ready, execution falls through and reads KBDR."
      }
    },
    "cps2390-code-10": {
      en: {
        stem: `The TRAP service routine below displays the character in R0 on the monitor. Complete the blank ______.

.ORIG x0420
      ST   R1, SaveR1
Try   LDI  R1, A       ; read DSR
      BRzp Try         ; wait until the display is ready
      ______           ; write R0 to DDR
      LD   R1, SaveR1
      RTI
A     .FILL xFE04      ; DSR address
B     .FILL xFE06      ; DDR address
SaveR1 .BLKW 1
      .END`,
        reference: "STI R0, B",
        explanation: "The polling loop exits only when the ready bit of DSR is 1. Then STI writes R0 to DDR (xFE06) to display the character, restores the register, and returns with RTI."
      }
    },
    "cps2390-code-11": {
      en: {
        stem: `The core of the HALT service routine below stops the clock by clearing bit 15 of MCR. Complete the blank ______.

      LDI  R1, MCR       ; read the current MCR
      LD   R0, MASK      ; mask x7FFF
      ______             ; clear bit 15
      STI  R1, MCR       ; write back to stop the clock
MASK  .FILL x7FFF
MCR   .FILL xFFFE`,
        reference: "AND R1, R1, R0",
        explanation: "MASK=x7FFF has bit 15 cleared. ANDing it with MCR clears bit 15 while leaving the other bits unchanged; writing the result back to MCR stops the clock."
      }
    },
    "cps2390-code-12": {
      en: {
        stem: "The LC-3 has no SUB instruction. Using only ADD, AND and NOT, write the instruction sequence that makes R2 equal to R3 - R4 (one instruction per line).",
        reference: "NOT R4, R4; ADD R4, R4, #1; ADD R2, R3, R4",
        explanation: "NOT R4,R4 inverts the bits, ADD R4,R4,#1 produces -R4 in two's complement, and ADD R2,R3,R4 computes R3 + (-R4)."
      }
    },
    "cps2390-code-13": {
      en: {
        stem: `The code below disables interrupts by clearing bit 14 of PSR. Complete the blank ______.

      LDI R1, PSR        ; read the current PSR
      LD  R2, INTMASK    ; mask xBFFF
      ______             ; clear bit 14
      STI R2, PSR        ; write back to disable interrupts
PSR     .FILL xFFFC
INTMASK .FILL xBFFF`,
        reference: "AND R2, R2, R1",
        explanation: "INTMASK=xBFFF has bit 14 cleared. ANDing it with PSR clears bit 14 while preserving the other bits; writing the result back to PSR disables interrupts."
      }
    },
    "cps2390-reg-01": {
      en: {
        stem: "In the LC-3, which register holds the address of the next instruction to be executed?",
        options: {
          a: "The program counter (PC)",
          b: "The instruction register (IR)",
          c: "The memory data register (MDR)",
          d: "General-purpose register R7"
        },
        explanation: "The PC always holds the address of the next instruction to fetch and execute; after the fetch it is incremented to point to the following instruction. The IR holds the instruction currently being executed."
      }
    },
    "cps2390-reg-02": {
      en: {
        stem: "Which register holds the instruction that is currently being executed?",
        options: {
          a: "PC",
          b: "IR",
          c: "R7",
          d: "PSR"
        },
        explanation: "During the fetch phase the instruction is read from memory into the IR; decode and execute use the instruction in the IR, while the PC already points to the next instruction."
      }
    },
    "cps2390-reg-03": {
      en: {
        stem: "When JSR (jump to subroutine) is executed, where is the return address saved?",
        options: {
          a: "R6",
          b: "R7",
          c: "PC",
          d: "IR"
        },
        explanation: "JSR / JSRR store the return address (the current value of PC) into R7, and the subroutine returns with RET (which is JMP R7). Note that TRAP does not use R7; it saves PC / PSR on the system stack."
      }
    },
    "cps2390-reg-04": {
      en: {
        stem: "In LC-3 programs, which register is conventionally used as the stack pointer?",
        options: {
          a: "R5",
          b: "R6",
          c: "R7",
          d: "R0"
        },
        explanation: "R6 is conventionally the stack pointer (SP); R7 is fixed as the subroutine return address; R5 is often used as a frame pointer or to hold a flag/result (for example, the comparison result in STRCMP)."
      }
    },
    "cps2390-reg-05": {
      en: {
        stem: "Which of the following instructions does NOT update the condition codes N / Z / P after it executes?",
        options: {
          a: "ADD R0, R1, R2",
          b: "LD  R0, LABEL",
          c: "ST  R0, LABEL",
          d: "LEA R0, LABEL"
        },
        explanation: "Only instructions that write a result into a general-purpose register update the condition codes: ADD / AND / NOT / LD / LDR / LDI / LEA all write a register. ST / STR write a register value to memory and do not write back a register, so N / Z / P are unchanged."
      }
    },
    "cps2390-reg-06": {
      en: {
        stem: "If R2 contains 0, what is the state of the condition codes after executing ADD R1, R2, #0?",
        options: {
          a: "N = 1",
          b: "Z = 1",
          c: "P = 1",
          d: "N, Z, P are all 0"
        },
        explanation: "ADD writes R2 + 0 into R1; the result is 0, so Z = 1, N = 0, P = 0. The condition codes reflect the most recent result written into a register."
      }
    },
    "cps2390-reg-07": {
      en: {
        stem: "What is the state of the condition codes after executing AND R3, R3, #0?",
        options: {
          a: "N = 1",
          b: "Z = 1",
          c: "P = 1",
          d: "They remain unchanged"
        },
        explanation: "ANDing any value with 0 gives 0; writing it to R3 sets Z = 1. This is the common idiom for clearing a register and setting the Z flag."
      }
    },
    "cps2390-reg-08": {
      en: {
        stem: "To test whether a register value is negative and branch if it is, which instruction should you use?",
        options: {
          a: "BRz",
          b: "BRn",
          c: "BRp",
          d: "BR"
        },
        explanation: "Condition code N = 1 means the most recent result was negative; BRn branches when N = 1. BRz corresponds to zero, BRp to positive, and BR (BRnzp) branches unconditionally."
      }
    },
    "cps2390-reg-09": {
      en: {
        stem: "Using only one LC-3 instruction, clear R0 and set the condition code Z = 1 (with N = 0 and P = 0). Write the instruction.",
        reference: "AND R0, R0, #0",
        explanation: "ANDing any value with 0 yields 0; the result written to R0 sets Z = 1, which both clears R0 and updates the condition codes."
      }
    },
    "cps2390-reg-10": {
      en: {
        stem: "After GETC (TRAP x20) reads a character from the keyboard, which register holds that character for the user program?",
        options: {
          a: "R0",
          b: "R1",
          c: "The keyboard data register KBDR",
          d: "R7"
        },
        explanation: "The GETC service routine reads the character from the device register KBDR (xFE02), then copies it into R0 and returns to the user program; the user program simply uses the character in R0."
      }
    },
    "cps2390-reg-11": {
      en: {
        stem: "In the von Neumann model, which register holds the current memory address being accessed, and which holds the data read from or written to memory?",
        options: {
          a: "PC and IR",
          b: "MAR and MDR",
          c: "IR and PC",
          d: "MDR and MAR"
        },
        explanation: "MAR (Memory Address Register) holds the address to access, and MDR (Memory Data Register) holds the data read from or written to memory. PC holds the instruction address and IR holds the current instruction; do not confuse them."
      }
    },
    "cps2390-reg-12": {
      en: {
        stem: "When a TRAP instruction transfers control to an OS service routine, what does the hardware push onto the system stack to save?",
        options: {
          a: "R7 and R6",
          b: "PC and PSR",
          c: "R0 and R1",
          d: "MAR and MDR"
        },
        explanation: "TRAP (as well as interrupts) causes the hardware to push the current PC and PSR onto the system stack, switch to supervisor mode, and jump through the vector; on return, RTI pops PSR and PC back. This differs from JSR, which saves the return address in R7."
      }
    }
  };

  const data = StudyHub.courseData.cps2390;
  data.i18n = Object.assign(data.i18n || {}, pack);
})();
