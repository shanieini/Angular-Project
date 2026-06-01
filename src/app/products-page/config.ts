export const tableConfig = {
    "columns": [
        { "key": "id", "label": "ID", "type": "text" },
        { "key": "name", "label": "Name", "type": "text" },
        {
            "key": "price",
            "label": "Price",
            "type": "number",
            "options": {
                "displayCurrencySymbol": "$",
                "displayShortenNumber": false
            }
        },
        {
            "key": "inStock",
            "label": "In Stock",
            "type": "boolean",
        },
        { "key": "releaseDate", "label": "Release Date", "type": "date" },
        { "key": "description", "label": "Description", "type": "text" }
    ]
};