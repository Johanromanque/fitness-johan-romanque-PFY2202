function transformImportMeta({ types: t }) {
  return {
    visitor: {
      MetaProperty(path) {
        if (
          path.node.meta.name === "import" &&
          path.node.property.name === "meta"
        ) {
          path.replaceWith(
            t.objectExpression([
              t.objectProperty(t.identifier("env"), t.objectExpression([])),
              t.objectProperty(t.identifier("hot"), t.identifier("undefined")),
              t.objectProperty(
                t.identifier("url"),
                t.stringLiteral("http://localhost:5173/"),
              ),
            ]),
          );
        }
      },
    },
  };
}

module.exports = {
  sourceType: "unambiguous",
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }],
    ["@babel/preset-react", { runtime: "automatic" }],
  ],
  plugins: [transformImportMeta],
};
