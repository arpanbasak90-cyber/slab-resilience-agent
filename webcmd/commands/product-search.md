# Product Search Command

## Purpose
Search the demo store, apply a price limit, open the first result,
and extract product details.

## Inputs
- `query`: product search term
- `maximum_price`: maximum price

## Output
- `product_name`
- `price`
- `currency`
- `availability`
- `source_url`

## Safety
- Read-only workflow
- Never add to cart
- Never checkout
- Never submit payment