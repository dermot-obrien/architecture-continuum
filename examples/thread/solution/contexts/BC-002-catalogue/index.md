---
kind: bounded-context
id: BC-002
title: "BC-002 Catalogue"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Catalogue"
part_of: PL-001
subdomain_kind: supporting
ubiquitous_language:
  - { term: "Book", definition: "A work by an author, in one or more editions" }
  - { term: "Edition", definition: "One published form of a book, with its own ISBN" }
  - { term: "Contributor", definition: "An author, editor, translator or illustrator of a book" }
relationships:
  - { with: BC-001, pattern: customer-supplier, role: supplier }
---
# BC-002 Catalogue

Here a book is something written. It has an author and editions, and can never be out of stock. The same word means two things, so there are two contexts, and the ISBN is what passes between them.
