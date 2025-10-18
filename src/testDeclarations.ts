import { DataProcessor, utils, eventHandler } from 'complex-library';

// Initialize the DataProcessor with config options
const processor = new DataProcessor({
  enableLogging: true,
  maxProcessCount: 5,
});

// Process data
const result = processor.process('some data');
console.log(result);

// Use overloaded utils function
const stringResult = utils('Hello');
const numberResult = utils(42);

// Event handling
eventHandler.on('dataProcessed', (data) => {
  console.log('Data processed event:', data);
});
