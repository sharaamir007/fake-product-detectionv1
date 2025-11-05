module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Remove source-map-loader
      webpackConfig.module.rules = webpackConfig.module.rules.map(rule => {
        if (rule.enforce === 'pre' && rule.use && rule.use.loader && rule.use.loader.includes('source-map-loader')) {
          return {
            ...rule,
            use: []
          };
        }
        return rule;
      });
      
      return webpackConfig;
    }
  }
};