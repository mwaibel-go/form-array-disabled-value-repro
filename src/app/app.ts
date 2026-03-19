import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormArray, FormControl } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [JsonPipe],
  template: `
  <dl>
    <dt>Form Array Status </dt>
    <dd>
      <pre><code>{{formArray.status}}</code></pre>
    </dd>
    <dt>Form Array Value </dt>
    <dd>
      <pre><code>{{formArray.value | json}}</code></pre>
    </dd>
    <dt> Form Control Status </dt>
    <dd><pre><code>{{formArray.controls.at(0)!.status}}</code></pre></dd>
  </dl>
  `,
})
export class App {
  protected readonly title = signal('rerpo');

  formArray = new FormArray([
    new FormControl(1)
  ])

  ngOnInit() {
    this.formArray.disable()
  }
}
