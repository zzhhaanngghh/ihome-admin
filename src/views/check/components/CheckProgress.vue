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
      title="审核详情"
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
      <el-descriptions-item v-if="form.type == '房屋信息'">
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
          <i class="el-icon-user"></i>
          拍摄者
        </template>
        <el-tag size="small">{{ form.photographer }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-time"></i>
          创建时间
        </template>
        <el-tag size="small" type="info">{{ form.createTime }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-location-outline"></i>
          审核状态
        </template>
        <el-tag
          size="small"
          :type="
            form.progressStatus == 3
              ? 'success'
              : form.progressStatus == 4
              ? 'danger'
              : form.progressStatus == 1
              ? 'info'
              : 'warning'
          "
        >
          {{ getValue(form.progressStatus) }}
        </el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-location-outline"></i>
          进度值
        </template>
        <el-tag size="small" ype="success">
          {{ form.progressValue + '%' }}
        </el-tag>
      </el-descriptions-item>
    </el-descriptions>
    <el-descriptions class="margin-top" :column="1" border :model="form">
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-chat-line-square"></i>
          备注
        </template>
        <el-tag size="small">{{ form.attributes.tips }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item
        v-if="form.attributes.video != null && form.attributes.video != ''"
      >
        <template slot="label">
          <i class="el-icon-chat-line-square"></i>
          现场视频
        </template>
        <video
          :src="transfer(form.attributes.video)"
          controls
          style="width: 100%; height: 300px"
        ></video>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-picture-outline"></i>
          现场情况
        </template>
        <div v-if="form.images != null">
          <el-row :gutter="50">
            <div v-for="(img, i) in form.images.split(',')" :key="i">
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
    <div slot="footer" class="dialog-footer">
      <el-button
        v-if="form.progressStatus == 11 || form.progressStatus == 2"
        type="danger"
        size="small"
        @click="confirm(false)"
      >
        不通过审核
      </el-button>
      <el-button
        v-if="form.progressStatus == 11 || form.progressStatus == 2"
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
  import { updateProgress } from '@/api/checked'
  import _net from '../../../config/net.config'

  import _ from 'lodash'
  export default {
    name: 'CheckProgress',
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
          let xx = value.slice(2, value.length)
          let _string = xx.toString().toString()
          let _result = _string.replaceAll(',', '-')
          return _result
        }
      },
      getValue(value) {
        switch (value) {
          case 1:
            return '待上传'
          case 11:
            return '待审核'
          case 2:
            return '待审核'
          case 3:
            return '已通过'
          case 4:
            return '未通过'
        }
      },
      showEdit(row) {
        this.title = '进度审核'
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
        _form.progressStatus = value ? 3 : 4
        _form.progressId = this.form.progressId
        const { data } = await updateProgress(_form)
        if (data.status === 0) {
          this.dialogFormVisible = false
          // this.setStatus.progressStatus = 2
          this.$emit('fetch-data')
        } else {
          // this.setStatus.progressStatus = 3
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
