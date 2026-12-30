<template>
  <el-table
    class="talent-table"
    :data="rows"
    :row-key="rowKey"
    :row-class-name="({ row }) => isCollapsed(row) ? 'compact-row' : ''"
    stripe
    border
  >
    <el-table-column label="Name" width="200">
      <template #header>
        <div class="name-header">
          Name
          <el-button link type="primary" size="small" @click="toggleAll">
            {{ allCollapsed ? 'Expand all' : 'Collapse all' }}
          </el-button>
        </div>
      </template>
      <template #default="{ row }">
        <div class="row-name">
          <button
            type="button"
            class="row-toggle"
            :aria-expanded="!isCollapsed(row)"
            :aria-label="`${row.Name || row.Specialization}, ${row.DegreeLong || row.Degree}`"
            @click="toggleRow(row)"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M5.5 3 10.5 8 5.5 13" fill="none" stroke="currentColor"
                    stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <span>{{ row.Name || row.Specialization }}</span>
        </div>
      </template>
    </el-table-column>
    <el-table-column label="Degree" width="120">
      <template #default="{ row }">
        <el-tag :type="degreeType(row)" size="small">{{ row.DegreeLong || row.Degree }}</el-tag>
      </template>
    </el-table-column>
    <el-table-column label="Requirements" width="200">
      <template #default="{ row }">
        <span v-html="row.Requirements"></span>
      </template>
    </el-table-column>
    <el-table-column label="Effect" min-width="300">
      <template #default="{ row }">
        <span v-html="row.Effect || row.Description"></span>
      </template>
    </el-table-column>
  </el-table>
</template>

<script setup>
import { computed, ref } from 'vue'
import { degreeRank } from '../utils/grouping'

const props = defineProps({ rows: { type: Array, required: true } })
const collapsed = ref(new Set())
const rowKey = row => `${row.Name || row.Specialization}|${row.DegreeLong || row.Degree}`
const isCollapsed = row => collapsed.value.has(rowKey(row))
const allCollapsed = computed(() => props.rows.every(isCollapsed))

function toggleRow(row) {
  const key = rowKey(row)
  if (!collapsed.value.delete(key)) collapsed.value.add(key)
}

function toggleAll() {
  collapsed.value = new Set(allCollapsed.value ? [] : props.rows.map(rowKey))
}

function degreeType(row) {
  const rank = degreeRank(row.DegreeLong || row.Degree)
  return rank === 1 ? 'primary' : rank === 2 ? 'warning' : 'danger'
}
</script>

<style scoped>
.name-header,
.row-name {
  display: flex;
  align-items: center;
  gap: 6px;
}

.name-header {
  justify-content: space-between;
}

.row-toggle {
  display: grid;
  place-items: center;
  flex: 0 0 24px;
  height: 24px;
  margin-left: -5px;
  cursor: pointer;
  color: inherit;
  background: none;
  border: none;
  border-radius: 4px;
  padding: 0;
}

.row-toggle[aria-expanded="true"] svg {
  transform: rotate(90deg);
}

.row-toggle:focus:not(:focus-visible) {
  outline: none;
}

.row-toggle:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
}

.talent-table :deep(.compact-row .cell),
.talent-table :deep(.compact-row .row-name span) {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.talent-table :deep(.compact-row br) {
  display: none;
}
</style>
