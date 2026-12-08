import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service.js';

describe('ProductsService', () => {
  const service = new ProductsService();

  it('geeft zes producten terug', () => {
    expect(service.findAll()).toHaveLength(6);
  });

  it('vindt een product op id', () => {
    expect(service.findOne(1).name).toBe('Gaming Mouse');
  });

  it('gooit een NotFoundException bij een onbekend id', () => {
    expect(() => service.findOne(99)).toThrow(NotFoundException);
  });
});
