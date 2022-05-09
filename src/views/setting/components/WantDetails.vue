<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogFormVisible"
    width="800px"
    @close="close"
  >
    <el-descriptions
      ref="form"
      class="margin-top"
      title="招募令详情"
      :column="2"
      border
      :model="form"
    >
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-user"></i>
          真实姓名
        </template>
        <el-tag size="small">{{ form.workerName }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-phone-outline"></i>
          联系方式
        </template>
        <el-tag size="small">{{ form.contact }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-c-scale-to-original"></i>
          详细地址
        </template>
        <el-tag size="small">{{ form.address }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-office-building"></i>
          技能名称
        </template>
        <el-tag size="small">{{ form.workerSkillName.toString() }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-time"></i>
          描述
        </template>
        <el-tag size="small" type="info">{{ form.workerDesc }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-time"></i>
          时间
        </template>
        <el-tag size="small">{{ form.freeTime }}</el-tag>
      </el-descriptions-item>
    </el-descriptions>
  </el-dialog>
</template>

<script>
  import { getWorkerInfo } from '@/api/wish'
  import { parseTime } from '@/utils/index'
  import _ from 'lodash'
  export default {
    name: 'WantDetails',
    data() {
      return {
        setStatus: {},
        form: {},
        title: '',
        dialogFormVisible: false,
      }
    },
    methods: {
      showEdit(row) {
        this.title = '招募令'
        this.getWantDetail(row.workerId)
        this.dialogFormVisible = true
      },
      close() {
        this.dialogFormVisible = false
      },
      async getWantDetail(id) {
        const { data } = await getWorkerInfo(id)
        if (data.status == 0) {
          this.form = data.body
        } else {
          this.$baseMessage(data.message, 'error')
        }
      },
    },
  }
</script>
