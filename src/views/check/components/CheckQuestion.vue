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
      title="问题审核详情"
      :column="2"
      border
      :model="form"
    >
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-pie-chart"></i>
          基本信息
        </template>
        <el-tag size="small">
          {{ form.projectName + '-' + transferData(form.partNames) }}
        </el-tag>
      </el-descriptions-item>
      <el-descriptions-item v-if="form.estateLocation != null">
        <template slot="label">
          <i class="el-icon-pie-chart"></i>
          房间信息
        </template>
        <el-tag size="small">
          {{ form.estateLocation }}
        </el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-pie-chart"></i>
          问题名称
        </template>
        <el-tag size="small">{{ transferData(form.faultNames) }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item v-if="form.issuesType == 2">
        <template slot="label">
          <i class="el-icon-pie-chart"></i>
          问题标签
        </template>
        <el-tag size="small">{{ form.issueTags }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-files"></i>
          问题部位
        </template>
        <el-tag size="small">{{ form.issueLocation }}</el-tag>
      </el-descriptions-item>

      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-user"></i>
          处理人
        </template>
        <el-tag size="small">{{ form.handlerUserId }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-time"></i>
          发现时间
        </template>
        <el-tag size="small" type="info">{{ form.discoveryTime }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-time"></i>
          预计处理时间
        </template>
        <el-tag size="small">{{ form.estimatedProcessingTime }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-location-outline"></i>
          状态
        </template>
        <el-tag
          size="small"
          :type="
            form.issuesStatus == 3
              ? 'success'
              : form.issuesStatus == 4
              ? 'danger'
              : form.issuesStatus == 2
              ? 'warning'
              : 'info'
          "
        >
          {{ getValue(form.issuesStatus) }}
        </el-tag>
      </el-descriptions-item>
      <!-- <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-location-outline"></i>
          整改状态
        </template>
        <el-tag
          size="small"
          :type="
            form.issueImages2 == null
              ? 'info'
              : form.issuesStatus == 3
              ? 'success'
              : 'warning'
          "
        >
          {{
            form.issueImages2 == null
              ? '未选择'
              : form.issuesStatus == 3
              ? '已整改'
              : '待整改'
          }}
        </el-tag>
      </el-descriptions-item> -->
    </el-descriptions>
    <el-descriptions class="margin-top" :column="1" border :model="form">
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-chat-line-square"></i>
          问题描述
        </template>
        <el-tag size="small">{{ form.issuesDesc }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-picture-outline"></i>
          现场情况
        </template>
        <div v-if="form.issueImages != null">
          <el-row :gutter="20">
            <div v-for="(img, i) in form.issueImages.split(',')" :key="i">
              <el-col :span="8">
                <el-image
                  style="width: 100px; height: 100px"
                  :src="transfer(img)"
                  :preview-src-list="[transfer(img)]"
                ></el-image>
              </el-col>
            </div>
          </el-row>
        </div>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-chat-line-square"></i>
          反馈描述
        </template>
        <el-tag size="small">{{ form.feedBack }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-picture-outline"></i>
          现场情况反馈
        </template>
        <div v-if="form.issueImages2 != null">
          <el-row :gutter="20">
            <div v-for="(img, i) in form.issueImages2.split(',')" :key="i">
              <el-col :span="8">
                <el-image
                  style="width: 100px; height: 100px"
                  :src="transfer(img)"
                  :preview-src-list="[transfer(img)]"
                ></el-image>
              </el-col>
            </div>
          </el-row>
        </div>
      </el-descriptions-item>
    </el-descriptions>
    <div v-if="form.issueImages2 != null" slot="footer" class="dialog-footer">
      <el-button
        v-if="form.issuesStatus == 2"
        type="danger"
        size="small"
        @click="confirm(false)"
      >
        不通过审核
      </el-button>
      <el-button
        v-if="form.issuesStatus == 2"
        type="primary"
        size="small"
        @click="confirm(true)"
      >
        通过审核
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { modQualityIssue } from '@/api/checked'
  import _net from '../../../config/net.config'

  import _ from 'lodash'
  export default {
    name: 'CheckQuestion',
    data() {
      return {
        setStatus: {},
        form: {},
        title: '',
        dialogFormVisible: false,
      }
    },
    computed: {
      transfer(id) {
        return function (id) {
          // let base = 'https://app.aixinfang.vip'
          let base = _net.baseURL
          return base + '/file/download?fileId=' + id
        }
      },
    },
    methods: {
      transferData(value) {
        if (typeof value != undefined) {
          let xx = []
          if (value.length > 2) {
            xx = value.slice(2, value.length)
          } else {
            xx = value
          }
          let _string = xx.toString()
          let _result = _string.replaceAll(',', '-')
          return _result
        }
      },
      getValue(value) {
        switch (value) {
          case 1:
            return '待上传'
          case 11:
            return '已上传'
          case 2:
            return '待审核'
          case 3:
            return '已通过'
          case 4:
            return '未通过'
        }
      },
      showEdit(row) {
        this.title = '问题审核'
        this.setStatus = row
        this.form = _.cloneDeep(row)
        this.dialogFormVisible = true
      },
      close() {
        this.dialogFormVisible = false
        // this.$emit('fetch-data')
      },
      async confirm(value) {
        let _form = {}
        _form.issuesStatus = value ? 3 : 4
        _form.qualityId = this.form.qualityId
        const { data } = await modQualityIssue(_form)
        if (data.status === 0) {
          this.dialogFormVisible = false
          // this.setStatus.issuesStatus = 2
          this.$emit('fetch-data')
        } else {
          // this.setStatus.issuesStatus = 3
          // if (value) {
          //   this.$emit('fetch-data')
          //   this.dialogFormVisible = false
          // } else {
          this.$baseMessage(data.message, 'error')
          // }
        }
      },
    },
  }
</script>
