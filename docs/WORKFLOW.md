# Development Workflow

## Philosophy

Think first.
Design second.
Build third.
Refactor always.

Never rush into implementation.

---

# Workflow

## 1. Discuss

Before writing code:

* Define the problem
* Explore possible solutions
* Consider trade-offs
* Choose the simplest good solution

No coding yet.

---

## 2. Design

Decide:

* Architecture
* File locations
* Naming conventions
* Data flow
* Database changes
* UI structure

Once agreed, the design becomes the implementation target.

---

## 3. Implement

Write clean, readable code.

Prioritize:

* Simplicity
* Consistency
* Maintainability

Avoid premature optimization.

---

## 4. Review

After implementation:

* Remove duplication
* Improve naming
* Check edge cases
* Verify responsiveness
* Test manually

---

## 5. Refactor

If something feels awkward:

* Simplify it
* Don't fear rewriting
* Leave the codebase cleaner than before

---

# Coding Standards

* Single responsibility per file
* Descriptive names
* Small, focused functions
* Reusable components
* Avoid unnecessary abstractions
* Keep comments meaningful

---

# Git

Use small, focused commits.

Examples:

* feat: add quote model
* feat: implement search page
* fix: resolve theme toggle issue
* refactor: simplify database service
* docs: update roadmap

---

# Project Structure

Every addition should fit naturally into the existing architecture.

If a feature requires bending the architecture, reconsider the design before implementing it.

---

# Decision Rule

When multiple solutions exist:

1. Prefer readability.
2. Prefer maintainability.
3. Prefer scalability.
4. Optimize performance only when necessary.

---

# Team Agreement

* Discuss before building.
* Agree before implementing.
* Build one feature at a time.
* Finish before expanding.
* Keep the project enjoyable to work on.

Quality is a feature.
