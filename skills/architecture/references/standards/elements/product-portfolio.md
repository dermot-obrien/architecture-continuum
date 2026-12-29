---
title: "Product portfolio"
---
# Product portfolio

## Definition

A product portfolio is a set of products that are funded, prioritised and reviewed together. It has one owner, a purpose and an order of investment priorities.

It answers: which products get the money, and why.

![Product portfolio at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](product-portfolio.svg)

## Example

[PF-001 Selling online](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/portfolios/PF-001-selling-online/index.md) holds three products: [PRD-001 Stock Availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-001-stock-availability/index.md), [PRD-002 Book Catalogue](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-002-book-catalogue/index.md) and [PRD-003 Online Shop](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-003-online-shop/index.md). The Head of Online decides what is spent on each, putting fewer cancelled orders first. The products come from two platforms, so the portfolio is not a platform by another name.

![One portfolio holding three products that two platforms offer](product-portfolio-example.svg)

## Source

IT4IT Standard 3.0.1, where products are held and governed in a portfolio.

## Where we differ

It records the owner, the purpose and the priorities, and nothing else. Backlogs and budgets by period belong to the tool that plans the work.

## Nearest in ArchiMate

Grouping.

## Notes

A portfolio lists no products. Each product names the portfolio it is in, so the link is kept once.

A portfolio cuts across platforms: products of several platforms may be in one portfolio. A platform says who provides a product, and a portfolio says who decides what is spent on it.

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `product-portfolio`, checked by [`product-portfolio.schema.json`](../schemas/v1.1.0/product-portfolio.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `purpose` | Yes | text | Why these products are held together, and what the portfolio is for. |
| `investment_priorities` | Yes | a list: text | What the portfolio puts money into first, most important first. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Product](product.md) | funded and prioritised in | [Product portfolio](product-portfolio.md) | `product.product_portfolio` |

<!-- end generated -->
