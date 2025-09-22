const Generator = require('yeoman-generator');
const chalk = require('chalk');
const yosay = require('yosay');
const path = require('path');

module.exports = class extends Generator {
  prompting() {
    
    this.log(
      yosay(`Welcome to the ${chalk.red('AIRA')} full-stack generator!`)
    );

    const prompts = [
      {
        type: 'input',
        name: 'projectName',
        message: 'What is your project name?',
        default: path.basename(process.cwd())
      },
      {
        type: 'input',
        name: 'description',
        message: 'Project description:',
        default: 'A full-stack application built with AIRA'
      },
      {
        type: 'input',
        name: 'author',
        message: 'Author name:',
        default: this.user.git.name() || 'AIRA Developer'
      },
      {
        type: 'confirm',
        name: 'includeShop',
        message: 'Include e-commerce features (aira-shop)?',
        default: false
      },
      {
        type: 'list',
        name: 'database',
        message: 'Choose database:',
        choices: [
          { name: 'PostgreSQL', value: 'postgres' },
          { name: 'MySQL', value: 'mysql' },
          { name: 'SQLite', value: 'sqlite' }
        ],
        default: 'postgres'
      },
      {
        type: 'confirm',
        name: 'includeRedis',
        message: 'Include Redis support?',
        default: true
      }
    ];

    return this.prompt(prompts).then(props => {
      this.props = props;
    });
  }

  writing() {
    const templateData = {
      projectName: this.props.projectName,
      description: this.props.description,
      author: this.props.author,
      includeShop: this.props.includeShop,
      database: this.props.database,
      includeRedis: this.props.includeRedis,
      moduleName: this.props.projectName.toLowerCase().replace(/[^a-z0-9]/g, '')
    };

    
    this._copyTemplate('**/*', templateData);
    
    
    this._copyTemplate('.*', templateData);
  }

  _copyTemplate(pattern, data) {
    this.fs.copyTpl(
      this.templatePath(pattern),
      this.destinationPath(),
      data,
      {},
      { globOptions: { dot: true } }
    );
  }

  install() {
    this.log(chalk.green('\n🚀 Setting up your AIRA project...\n'));
    
    
    this.spawnCommandSync('go', ['mod', 'init', this.props.projectName], {
      cwd: this.destinationPath('src')
    });
    
    this.spawnCommandSync('go', ['mod', 'tidy'], {
      cwd: this.destinationPath('src')
    });

    
    this.npmInstall([], {}, {
      cwd: this.destinationPath('frontend/admin')
    });

    this.npmInstall([], {}, {
      cwd: this.destinationPath('frontend/front')
    });
  }

  end() {
    this.log(chalk.green('\n✨ AIRA project created successfully!\n'));
    this.log(chalk.cyan('Next steps:'));
    this.log(`  cd ${this.props.projectName}`);
    this.log('  make dev    # Start development servers');
    this.log('  make build  # Build for production');
    this.log('\n📚 Check docs/ folder for AI-friendly documentation');
    this.log('🎯 Happy coding with AIRA!');
  }
};
