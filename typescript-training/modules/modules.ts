//Modules in TS

//In TypeScript, each and every file will be treated as an independent component. Whenever we want to share any data or function from one file to another file, we are going to convert these files as a module, and then we are going to export the data.


//Whenever we want to import or export the data in JavaScript or TypeScript, first we need to make some changes in the configuration file. 


//In the package.json file, we need to set the "type" to "module" to enable ES module support.

// {
//     "type": "module"
// }

//In the tsconfig.json file, we need to set "allowImportingTsExtensions" to true and "noEmit" to true to enable proper module support for TypeScript files.

// {
//     "allowImportingTsExtensions": true,
//     "noEmit": true,
// }






//modules are used to export any data from one file to another file
//1.within the package.json we need to enable the modules
//by default it will follows common old javascript package
//you need to enable latest configuration by updating type as " modules "
//2.you need to allow typescript extension files and you  need to update no emit as "true"
//3.we need to use export ,import and default keywords