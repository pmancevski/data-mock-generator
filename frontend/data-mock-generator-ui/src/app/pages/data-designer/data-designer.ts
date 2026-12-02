
import { Component, signal } from '@angular/core';

interface DataField {
  name: string;
  dataType: string;
  provider: string;
  unique: boolean;
  nullable: boolean;
}

@Component({
  selector: 'app-data-designer',
  imports: [],
  templateUrl: './data-designer.html',
  styleUrl: './data-designer.scss',
})
export class DataDesigner {

  protected readonly fields = signal<DataField[]>([]);

  protected addField(): void {
    const newField: DataField = {
      name: `field_${this.fields().length + 1}`,
      dataType: 'String',
      provider: '',
      unique: false,
      nullable: false
    };

    this.fields.update(fields => [...fields, newField]);
  }
}
