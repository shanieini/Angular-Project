export const columnsConfig = {
    "columns": [
        { "key": "id", "label": "ID", "type": "text" },
        { "key": "name", "label": "Name", "type": "text" },
        {
            "key": "price",
            "label": "Price",
            "type": "currency",
            "options": {
                "displayCurrencySymbol": "$",
                "displayShortenNumber": true
            }
        },
        {
            "key": "inStock",
            "label": "In Stock",
            "type": "number",
        },
        { "key": "releaseDate", "label": "Release Date", "type": "date" },
        { "key": "description", "label": "Description", "type": "text" }
    ]
};