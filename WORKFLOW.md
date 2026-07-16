# AI-Assisted Workflow Comparison

## Overview

For this exercise, I implemented the same React settings form using two different prompting approaches. The goal was to compare how prompt quality affects the quality of AI-generated code.

## Round One: Vague Prompt

In the first round, I intentionally used a simple prompt:

"Create a React settings page."

The AI generated a functional form containing the required fields. However, it made several assumptions because the prompt lacked detail. The validation was incomplete, the save button was always enabled, and the error messages were minimal. The component worked, but it required manual review and several modifications before it could be considered production-ready.

## Round Two: Precise Prompt

For the second round, I provided detailed requirements. I specified that the form should use React functional components, controlled inputs, inline validation messages, email validation, a disabled save button until the form became valid, and clean, readable code.

The generated result was significantly better. The structure was more organized, validation logic was clearer, and very few manual edits were required. The generated code closely matched the intended behavior from the beginning.

## Comparison

The difference between the two approaches was clear. The vague prompt saved time initially but required more debugging and manual improvements afterward. The precise prompt took longer to write but reduced the total development effort because the generated code was much closer to the expected implementation.

Providing clear constraints, expected behavior, and validation requirements allowed the AI to generate higher-quality code with fewer mistakes.

## AI Mistake Found

One issue I noticed during testing was that the initial AI-generated version did not properly disable the save button when the form contained invalid input. After reviewing the implementation, this behavior was corrected before completing the feature.

## Conclusion

This exercise demonstrated that AI works best when given precise instructions rather than broad requests. Writing detailed prompts, verifying the generated code, and testing the final implementation produced a much more reliable result. I learned that careful prompting and verification are essential parts of an AI-assisted development workflow.