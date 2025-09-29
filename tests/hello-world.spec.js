const { expect } = require('chai');

describe('Hello World Test', () => {
    it('should return hello world', () => {
        const greeting = 'hello world';
        expect(greeting).to.equal('hello world');
    });
});