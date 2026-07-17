module.exports = function (api) {
    api.cache(true);

    return {
        presets: [
            [
                "babel-preset-expo",
                { jsxImportSource: "nativewind" }
            ],
            "nativewind/babel", // <-- Must be here as a preset
        ],
    };
};