import { Component, computed, inject, input, signal, Signal } from '@angular/core';
import { GuideService } from '../../services/guide.service';
import { NgComponentOutlet } from '@angular/common';
import { Highlight } from 'ngx-highlightjs';
import { ActivatedRoute } from '@angular/router';
import { LinkifyPipe } from '../../pipes/linkify.pipe';
import { SafeHtmlPipe } from '../../pipes/safe-html.pipe';
import { ParseImgPipe } from '../../pipes/parse-img.pipe';

@Component({
  imports: [Highlight, NgComponentOutlet, LinkifyPipe, SafeHtmlPipe, ParseImgPipe],
  selector: 'app-guide-page',
  styleUrl: './guide-page.css',
  templateUrl: './guide-page.html',
})
export class GuidePage {
  private route = inject(ActivatedRoute);

  id = this.route.snapshot.queryParamMap.get('id');

  guideService = inject(GuideService)
  item = this.guideService.getGuide(Number(this.id))
  category = this.guideService.getCategory(this.item.categoryId)

  activeTabIndex = signal(0);

  // Автоматически получаем текущий выбранный объект codeFile
  currentFile = computed(() => {
    const files = this.item.exampleTask;
    return files[this.activeTabIndex()] ?? files[0];
  });

  // Метод для переключения вкладки
  selectTab(index: number) {
    this.activeTabIndex.set(index);
  }

  copiedIndex: number | null = null;

  copyCode(code: string, index: number) {
    navigator.clipboard.writeText(code).then(() => {
      this.copiedIndex = index;
      setTimeout(() => {
        if (this.copiedIndex === index) {
          this.copiedIndex = null;
        }
      }, 5000);
    });
  }
}
